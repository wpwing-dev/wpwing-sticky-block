# Developer Documentation - Sticky Header & Floating Bar Block by WPWing

This document provides a technical reference for WordPress developers and agencies extending, integrating, or styling **Sticky Header & Floating Bar Block by WPWing** (`wpwing-sticky-block`, v2.16.0).

---

## 1. Technical Architecture Overview

### Plugin Metadata & Requirements

- **Plugin Slug:** `wpwing-sticky-block`
- **Main Plugin File:** `src/wpwing-sticky-block.php`
- **Block Name:** `wpwing/sticky-block` (Block API Version 3)
- **Requires WordPress:** 5.8+ (Tested up to 7.1)
- **Requires PHP:** 7.4+
- **Text Domain:** `wpwing-sticky-block` (translations in `src/languages/` for `de_DE`, `es_ES`, and `fr_FR`)

### Database & Storage

- **Custom Database Tables:** None. The plugin does not create or query any custom database tables.
- **WordPress Options (`wp_options`):**
  - `wpwing_sticky_block_installed_at` (int) - Unix timestamp recorded on plugin activation (or first `init` if unset), used to determine 30-day eligibility for the editor review prompt.
  - `wpwing_sticky_block_review_dismissed` (int/bool) - Set to `1` when the review prompt is dismissed via the REST API.
- **Block Data Storage:** All block settings are stored as standard Gutenberg block attributes in post content and serialized as `data-*` attributes (plus optional inline CSS custom properties on the dismiss button) in the saved HTML markup (`src/assets/src/save.js`).
- **Client-Side Browser Storage:** When a block has `dismissible: true`, dismissal state is stored in the visitor's browser under the key:
  ```text
  wpwing-sticky-dismissed:<block.id || location.pathname + "#" + index>
  ```
  - `dismissExpiry === 0`: stored in `window.sessionStorage` (persists for the browser session).
  - `dismissExpiry > 0`: stored in `window.localStorage` with an expiration timestamp (`Date.now() + dismissExpiry * 86400000`).

### WooCommerce / HPOS Compatibility

This plugin is a standalone WordPress Gutenberg block plugin and does not interact with WooCommerce orders, custom post types, or checkout data. It does not declare WooCommerce HPOS compatibility because it has no WooCommerce integration or dependency.

### Asset Loading & Frontend Runtime

Block assets are registered from `src/assets/public/block.json` via `register_block_type( __DIR__ . '/assets/public' )` on the WordPress `init` hook:

| `block.json` Property | Compiled File | Handle / Loading Context | Dependencies |
| --- | --- | --- | --- |
| `editorScript` | `assets/public/index.js` | `wpwing-sticky-block-editor-script` (Block Editor only) | `react-jsx-runtime`, `wp-block-editor`, `wp-blocks`, `wp-components`, `wp-element`, `wp-i18n` |
| `editorStyle` | `assets/public/index.css` (`index-rtl.css`) | Block Editor only | None |
| `style` | `assets/public/style-index.css` (`style-index-rtl.css`) | Block Editor and Frontend (loaded when block is present) | None |
| `viewScript` | `assets/public/frontend.js` | Frontend only (conditionally enqueued when `wpwing/sticky-block` is rendered) | None (vanilla JS, no jQuery) |

Additionally, `wpwing_sticky_block_enqueue_editor_assets()` hooks into `enqueue_block_editor_assets` to inject `window.wpwingStickyBlock` via `wp_add_inline_script()` before `wpwing-sticky-block-editor-script`:

```js
window.wpwingStickyBlock = {
	showReviewPrompt: true | false,
	dismissEndpoint: 'https://example.com/wp-json/wpwing-sticky-block/v1/dismiss-review',
	nonce: '<wp_rest nonce>',
	reviewUrl: 'https://wordpress.org/support/plugin/wpwing-sticky-block/reviews/#new-post',
};
```

### Runtime Behavior Highlights (`src/assets/src/frontend.js`)

- **Two Sticky Modes:**
  - `viewport` (default): Uses `position: fixed` via `.is-sticky`. Inserts an `<div aria-hidden="true">` spacer element matching `block.offsetHeight` to prevent Cumulative Layout Shift (CLS). Recalculates trigger offset on `resize`, `load`, and `ResizeObserver` on `document.body`.
  - `container`: Uses CSS `position: sticky` via `.is-mode-container`. Confines the block to its parent container while still toggling `.is-sticky` / `.is-not-sticky`, applying sticky-state styles, and dispatching custom events.
- **Admin Bar Awareness:** Reads `#wpadminbar` height only when `window.innerWidth >= 783` (below `783px`, WordPress makes the admin bar `position: absolute` so it scrolls away).
- **Reduced Motion:** Respects `window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches`. When enabled, entry and exit animations are skipped and sticky states snap cleanly.
- **Scroll Throttling:** Uses passive `scroll` and `resize` listeners throttled via `requestAnimationFrame`.

---

## 2. Action Hooks (`do_action`) & Frontend Events

### PHP Action Hooks

The plugin does **not** define any custom PHP `do_action()` hooks.

For reference, the plugin registers callbacks on the following WordPress core hooks in `src/wpwing-sticky-block.php`:

- `init` -> `wpwing_sticky_block_init`
- `register_activation_hook` -> `wpwing_sticky_block_activate`
- `enqueue_block_editor_assets` -> `wpwing_sticky_block_enqueue_editor_assets`
- `rest_api_init` -> `wpwing_sticky_block_register_rest_routes`

### JavaScript Custom Events (Frontend)

The frontend script (`src/assets/src/frontend.js`) dispatches three bubbling `CustomEvent`s directly on the `.wp-block-wpwing-sticky-block` element:

| Event Name | Bubbles | File & Lines | Trigger Condition |
| --- | --- | --- | --- |
| `wpwing:sticky` | `true` | `src/assets/src/frontend.js` (lines 346, 559) | Dispatched when the block enters the sticky state (both `viewport` and `container` modes). |
| `wpwing:unsticky` | `true` | `src/assets/src/frontend.js` (lines 359, 615) | Dispatched when the block leaves the sticky state (both `viewport` and `container` modes). |
| `wpwing:dismiss` | `true` | `src/assets/src/frontend.js` (lines 395, 802) | Dispatched when a visitor clicks the `.wpwing-sticky-dismiss` close button. |

#### Example: Listening to Sticky Lifecycle Events

```js
document.addEventListener( 'wpwing:sticky', ( event ) => {
	const stickyBlock = event.target;
	console.log( 'Block became sticky:', stickyBlock );
} );

document.addEventListener( 'wpwing:unsticky', ( event ) => {
	const stickyBlock = event.target;
	console.log( 'Block returned to normal flow:', stickyBlock );
} );

document.addEventListener( 'wpwing:dismiss', ( event ) => {
	const stickyBlock = event.target;
	// Example: send an analytics event when a visitor dismisses a promo bar.
	if ( window.gtag ) {
		window.gtag( 'event', 'sticky_bar_dismissed', {
			block_id: stickyBlock.id || 'unnamed',
		} );
	}
} );
```

---

## 3. Filter Hooks (`apply_filters`)

### `wpwing_sticky_block_show_review_prompt`

Controls whether the 30-day review prompt card is displayed in the Gutenberg block inspector sidebar.

- **File:** `src/wpwing-sticky-block.php` (line 59)
- **Parameters:**
  - `$eligible` (`bool`) - `true` when the plugin has been installed for at least 30 days and has not been dismissed; `false` otherwise.
- **Return Type:** `bool`
- **Note:** Passing `?wpwing_review_test` in the editor URL for users with `edit_posts` capability bypasses this filter and forces the prompt to appear for testing.

#### Example: Disable the Editor Review Prompt Site-Wide

```php
<?php
/**
 * Permanently disable the WPWing Sticky Block editor review prompt.
 */
add_filter( 'wpwing_sticky_block_show_review_prompt', '__return_false' );
```

#### Example: Show the Review Prompt Only to Administrators

```php
<?php
/**
 * Restrict the WPWing Sticky Block review prompt to users who can manage_options.
 *
 * @param bool $eligible Whether the site meets the default 30-day eligibility check.
 * @return bool
 */
add_filter(
	'wpwing_sticky_block_show_review_prompt',
	function ( bool $eligible ): bool {
		return $eligible && current_user_can( 'manage_options' );
	}
);
```

For reference, the plugin also hooks into two WordPress core filters in `src/wpwing-sticky-block.php`:

- `plugin_action_links_{plugin_basename}` -> `wpwing_sticky_block_action_links`
- `plugin_row_meta` -> `wpwing_sticky_block_row_meta`

---

## 4. Shortcodes, Gutenberg Block & REST API Endpoints

### Shortcodes

This plugin does **not** register any shortcodes. All functionality is delivered through the `wpwing/sticky-block` Gutenberg block.

### Gutenberg Block (`wpwing/sticky-block`)

- **Block Name:** `wpwing/sticky-block`
- **Category:** `design`
- **Supports:** `html: false`
- **InnerBlocks:** Unrestricted container (accepts any Gutenberg blocks)
- **Block Transforms (`src/assets/src/index.js`):**
  - `core/group` -> `wpwing/sticky-block` (preserves inner blocks)
  - `wpwing/sticky-block` -> `core/group` (preserves inner blocks)
- **Deprecated Save Formats (`src/assets/src/index.js`):** Maintains two deprecated definitions (v2 root `data-*` without Phase 2 attributes, and v1 inner `<div id="wpwing-sticky">` wrapper) for backward compatibility.

#### Registered Block Variations (`src/assets/src/variations.js`)

All variations are registered with `scope: [ 'inserter' ]`:

| Variation Name | Title | Pre-Configured Attributes |
| --- | --- | --- |
| `sticky-nav-bar` | Sticky Nav Bar | `fullWidthWhenSticky: true`, `stickyBackground: "#ffffff"`, `stickyShadow: "sm"`, `zIndex: 100` |
| `cookie-notice-bar` | Cookie Notice Bar | `stickyPosition: "bottom"`, `fullWidthWhenSticky: true`, `dismissible: true`, `dismissExpiry: 30`, `stickyBackground: "#1e1e1e"`, `stickyTextColor: "#ffffff"` |
| `floating-cta` | Floating CTA | `stickyPosition: "bottom"`, `revealMode: "scroll"`, `scrollTriggerType: "percent"`, `scrollTriggerPercent: 30`, `dismissible: true`, `dismissExpiry: 7`, `stickyBorderRadius: 8`, `stickyShadow: "md"`, `stickyExtraClass: "wpwing-pattern-floating-cta"` |
| `back-to-top` | Back to Top | `stickyPosition: "bottom"`, `revealMode: "scroll"`, `scrollTriggerType: "percent"`, `scrollTriggerPercent: 20`, `hideBeforeSticky: true`, `stickyBorderRadius: 999`, `stickyShadow: "sm"`, `stickyExtraClass: "wpwing-pattern-back-to-top"` |

#### Block Attributes (`src/assets/src/block.json` & `src/assets/src/save.js`)

Attributes marked "omitted at default" are excluded from the saved HTML `data-*` attributes when equal to their default value to keep serialized markup clean.

| Attribute | Type | Default | Saved HTML Attribute | Notes |
| --- | --- | --- | --- | --- |
| `stickyMode` | `string` | `"viewport"` | `data-sticky-mode` | `"viewport"` or `"container"` (omitted when `"viewport"`). |
| `stickyPosition` | `string` | `"top"` | `data-sticky-position` | `"top"` or `"bottom"` (omitted when `"top"`). |
| `topSpace` | `integer` | `0` | `data-top-space` | Top offset in px (`0`-`300`). |
| `bottomSpace` | `integer` | `0` | `data-bottom-space` | Bottom offset in px (`0`-`300`), emitted when `stickyPosition === "bottom"`. |
| `checkForAdmin` | `boolean` | `true` | `data-check-for-admin` | Adds `#wpadminbar` height on viewports `>= 783px`. |
| `zIndex` | `integer` | `1` | `data-z-index` | CSS `z-index` (`-100` to `1000`). |
| `revealMode` | `string` | `"immediate"` | `data-reveal-mode` | `"immediate"`, `"scroll"`, or `"delay"` (omitted when `"immediate"`). |
| `revealDelay` | `integer` | `0` | `data-reveal-delay` | Delay in seconds (`1`-`60`), emitted when `revealMode === "delay"` and `> 0`. |
| `scrollTriggerType` | `string` | `"pixels"` | `data-scroll-trigger-type` | `"pixels"` or `"percent"` (emitted when `revealMode === "scroll"` and `"percent"`). |
| `scrollTriggerOffset` | `integer` | `0` | `data-scroll-trigger-offset` | Scroll threshold in px (`0`-`2000`, omitted when `0`). |
| `scrollTriggerPercent` | `integer` | `0` | `data-scroll-trigger-percent` | Scroll threshold in `%` (`1`-`100`, emitted when `revealMode === "scroll"` and `scrollTriggerType === "percent"`). |
| `hideBeforeSticky` | `boolean` | `false` | `data-hide-before-sticky` | Legacy/companion flag synced when `revealMode === "scroll"` (omitted when `false`). |
| `scrollDirection` | `string` | `"always"` | `data-scroll-direction` | `"always"` or `"up-only"`. |
| `stopBefore` | `string` | `""` | `data-stop-before` | CSS selector of element that un-sticks the block (omitted when empty). |
| `dismissible` | `boolean` | `false` | `data-dismissible` | Renders `.wpwing-sticky-dismiss` button (omitted when `false`). |
| `dismissExpiry` | `integer` | `0` | `data-dismiss-expiry` | Days to remember dismissal (`0`-`365`, emitted when `dismissible === true`). |
| `dismissButtonPosition` | `string` | `"right"` | `data-dismiss-position` | `"right"` or `"left"` (also sets `.wpwing-sticky-dismiss--{pos}` class). |
| `dismissButtonSize` | `integer` | `24` | `--dismiss-size` (inline style) | Button diameter in px (`16`-`48`, omitted when `24`). |
| `dismissButtonColor` | `string` | `""` | `--dismiss-color` (inline style) | Dismiss icon color (omitted when empty). |
| `dismissButtonBackground` | `string` | `""` | `--dismiss-bg` (inline style) | Dismiss button background color (omitted when empty). |
| `disableOnMobile` | `boolean` | `false` | `data-disable-on-mobile` | Disables sticky when `window.innerWidth < mobileBreakpoint`. |
| `mobileBreakpoint` | `integer` | `768` | `data-mobile-breakpoint` | Mobile breakpoint in px (`320`-`1200`, emitted when `disableOnMobile === true`). |
| `disableOnDesktop` | `boolean` | `false` | `data-disable-on-desktop` | Disables sticky when `window.innerWidth > desktopBreakpoint`. |
| `desktopBreakpoint` | `integer` | `1024` | `data-desktop-breakpoint` | Desktop breakpoint in px (`600`-`1920`, emitted when `disableOnDesktop === true`). |
| `stickyBackground` | `string` | `""` | `data-sticky-bg` | Background color applied while sticky. |
| `stickyTextColor` | `string` | `""` | `data-sticky-text-color` | Text color applied while sticky. |
| `stickyOpacity` | `integer` | `100` | `data-sticky-opacity` | Opacity percentage (`10`-`100`, omitted when `100`). |
| `stickyShadow` | `string` | `"none"` | `data-sticky-shadow` | `"none"`, `"sm"`, `"md"`, or `"lg"` (omitted when `"none"`). |
| `stickyPaddingTop` | `integer` | `0` | `data-sticky-padding-top` | Top padding in px when sticky (omitted when `0`). |
| `stickyPaddingRight` | `integer` | `0` | `data-sticky-padding-right` | Right padding in px when sticky (omitted when `0`). |
| `stickyPaddingBottom` | `integer` | `0` | `data-sticky-padding-bottom` | Bottom padding in px when sticky (omitted when `0`). |
| `stickyPaddingLeft` | `integer` | `0` | `data-sticky-padding-left` | Left padding in px when sticky (omitted when `0`). |
| `stickyBorderStyle` | `string` | `"none"` | `data-sticky-border-style` | `"none"`, `"solid"`, or `"dashed"` (omitted when `"none"`). |
| `stickyBorderWidth` | `integer` | `1` | `data-sticky-border-width` | Border width in px (`1`-`10`, emitted when `stickyBorderStyle !== "none"`). |
| `stickyBorderColor` | `string` | `""` | `data-sticky-border-color` | Border color when sticky (omitted when empty). |
| `stickyBorderRadius` | `integer` | `0` | `data-sticky-border-radius` | Border radius in px (`0`-`50`, omitted when `0`). |
| `fullWidthWhenSticky` | `boolean` | `false` | `data-full-width-when-sticky` | Sets `left: 0; right: 0; width: auto` when sticky. |
| `stickyMinWidth` | `integer` | `0` | `data-sticky-min-width` | Minimum width in px when sticky (`0`-`1920`, omitted when `0`). |
| `stickyMaxWidth` | `integer` | `0` | `data-sticky-max-width` | Maximum width in px when sticky (`0`-`1920`, omitted when `0`). |
| `stickyScale` | `integer` | `100` | `data-sticky-scale` | Scale percentage (`50`-`100`, omitted when `100`). |
| `stickyTransition` | `string` | `"none"` | `data-sticky-transition` | `"none"`, `"fade"`, `"slide"`, or `"fade-slide"`. |
| `stickyTransitionDuration` | `integer` | `300` | `data-sticky-transition-duration` | Duration in ms (`50`-`600`, emitted when `stickyTransition !== "none"`). |
| `stickyTransitionEasing` | `string` | `"ease"` | `data-sticky-transition-easing` | `"ease"`, `"ease-in"`, `"ease-out"`, `"ease-in-out"`, or `"linear"`. |
| `ariaLabel` | `string` | `""` | `aria-label` | Accessibility label on the block wrapper (omitted when empty). |
| `stickyExtraClass` | `string` | `""` | `data-sticky-extra-class` | Space-separated CSS class(es) toggled on/off while sticky. |

### REST API Endpoints

Registered on `rest_api_init` in `src/wpwing-sticky-block.php` under namespace `wpwing-sticky-block/v1`:

| Method | Route | Permission Callback | Behavior & Response |
| --- | --- | --- | --- |
| `POST` | `/wp-json/wpwing-sticky-block/v1/dismiss-review` | `current_user_can( 'edit_posts' )` | Sets `wpwing_sticky_block_review_dismissed` option to `1`. Returns `200 OK` with `{ "success": true }`. |
| `POST` | `/wp-json/wpwing-sticky-block/v1/reset-review` | `current_user_can( 'edit_posts' )` | Deletes `wpwing_sticky_block_review_dismissed` and sets `wpwing_sticky_block_installed_at` to `1000000`. Returns `200 OK` with `{ "success": true }`. |

---

## 5. CSS Classes & Custom Properties

### Frontend & Shared CSS Classes (`src/assets/src/style.scss`)

| Class / Selector | Applied When | Purpose |
| --- | --- | --- |
| `.wp-block-wpwing-sticky-block` | Always | Root block wrapper generated by WordPress. |
| `.is-not-sticky` | Default / unstuck state | Present whenever the block is in normal document flow. |
| `.is-sticky` | Stuck state | Applies `position: fixed`, `top: var(--sticky-top, 0)`, and `z-index: var(--sticky-z-index, 1)`. |
| `.is-sticky--bottom` | Stuck at bottom (`stickyPosition: "bottom"`) | Overrides `top: auto` and sets `bottom: var(--sticky-bottom, 0)`. |
| `.is-mode-container` | Container mode active (`stickyMode: "container"`) | Applies `position: sticky` with `--sticky-top`, `--sticky-bottom`, and `--sticky-z-index`. |
| `.wpwing-sticky-dismiss` | Dismissible enabled | Circular close button positioned inside the sticky block. |
| `.wpwing-sticky-dismiss--right` | `dismissButtonPosition: "right"` | Anchors the dismiss button to `right: 8px`. |
| `.wpwing-sticky-dismiss--left` | `dismissButtonPosition: "left"` | Anchors the dismiss button to `left: 8px`. |
| `.wpwing-pattern-floating-cta` | Floating CTA preset (via `stickyExtraClass`) | Anchors the sticky block to `right: 24px; left: auto; width: fit-content !important;`. |
| `.wpwing-pattern-back-to-top` | Back to Top preset (via `stickyExtraClass`) | Anchors the sticky block to `right: 24px; left: auto; width: fit-content !important;`. |

### Editor-Only CSS Classes (`src/assets/src/editor.scss`)

- `.wp-block-wpwing-sticky-block` - Adds a subtle `1px dashed rgba(0, 0, 0, 0.2)` outline in the editor canvas.
- `.wpwing-sticky-review-prompt` (and BEM elements `__header`, `__stars`, `__title`, `__message`, `__actions`, `__btn-review`, `__btn-dismiss`) - Styles the 30-day review prompt card in the inspector sidebar.

### CSS Custom Properties

| Custom Property | Default | Element | Description |
| --- | --- | --- | --- |
| `--sticky-top` | `0` (fixed) / `auto` (container) | `.wp-block-wpwing-sticky-block` | Computed top offset (`topSpace` + admin bar height when enabled and viewport `>= 783px`). |
| `--sticky-bottom` | `0` (fixed) / `auto` (container) | `.wp-block-wpwing-sticky-block` | Bottom offset (`bottomSpace` in px) when `stickyPosition` is `"bottom"`. |
| `--sticky-z-index` | `1` | `.wp-block-wpwing-sticky-block` | Stacking order (`zIndex` attribute). |
| `--dismiss-size` | `24px` | `.wpwing-sticky-dismiss` | Button width and height; inner SVG scales to `calc(var(--dismiss-size, 24px) * 0.58)`. |
| `--dismiss-color` | `inherit` | `.wpwing-sticky-dismiss` | Icon stroke color (`currentColor`). |
| `--dismiss-bg` | `transparent` | `.wpwing-sticky-dismiss` | Dismiss button background fill. |

### Theme Styling Examples

```css
/* Apply a backdrop blur (frosted glass effect) when a sticky header is active */
.wp-block-wpwing-sticky-block.is-sticky {
	backdrop-filter: blur(10px);
	-webkit-backdrop-filter: blur(10px);
}

/* Style links inside a sticky block differently when stuck vs. unstuck */
.wp-block-wpwing-sticky-block.is-not-sticky a {
	color: #ffffff;
}

.wp-block-wpwing-sticky-block.is-sticky a {
	color: #111827;
}

/* Target a custom class added via Advanced > CSS class when sticky */
.wp-block-wpwing-sticky-block.is-sticky.my-compact-header .wp-block-site-logo img {
	max-height: 36px;
	transition: max-height 0.2s ease;
}
```

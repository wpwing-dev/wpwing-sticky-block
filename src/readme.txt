=== Sticky Header, Menu & Floating Bar Block - WPWing ===

Contributors:      wpwing, voboghure
Tags:              sticky, sticky header, sticky menu, floating bar, sticky block
Requires at least: 5.8
Tested up to:      7.2
Requires PHP:      7.4
Stable tag:        2.18.0
License:           GPL-3.0-or-later
License URI:       https://www.gnu.org/licenses/gpl-3.0.html

Sticky headers, menus, and floating bars for Classic themes, Page Builders, Gutenberg, and FSE. Zero dependencies, under 4 KB.

== Description ==

[Try the Live Demo](https://playground.wordpress.net/?plugin=wpwing-sticky-block) - test all four presets in WordPress Playground directly in your browser with zero setup.

**Works everywhere in WordPress** - **Classic Themes** (Astra, GeneratePress, Storefront, Kadence, OceanWP), **Page Builders** (Elementor, Divi), **Gutenberg**, and **Full Site Editing (FSE)**. Make any existing site header, navigation menu, announcement bar, or custom container follow visitors as they scroll without writing a line of JavaScript.

**Why not core `position: sticky`?** Core's sticky position only keeps a block pinned while its parent container is on screen, and it cannot hide, reveal, dismiss, or restyle an element as the visitor scrolls. This plugin uses `position: fixed` with scroll detection, so a header, menu, cookie bar, or call-to-action stays in view in any layout - with an offset, a reveal trigger, sticky-state styles, and a dismiss button.

**Three flexible ways to stick anything:**

1. **Universal Sitewide Sticky Rules (`WPWing -> Sticky Block`)** - stick your existing theme header or navigation menu across the entire site, Front Page, Posts, Pages, or WooCommerce pages using 1-click theme selector presets (`#masthead`, `header.site-header`, `.wp-block-template-part`, `.site-header-primary-section`, `#site-header`). Zero-overhead conditional loading outputs 0 bytes and loads no scripts on pages where no enabled rule matches.
2. **Classic Editor & Page Builder Shortcode (`[wpwing_sticky]`)** - wrap any content (`[wpwing_sticky]...[/wpwing_sticky]`) or target an existing DOM element (`[wpwing_sticky selector="#masthead"]`) in Elementor, Divi, Classic Editor, or widgets. Frontend assets load only on pages where the shortcode is used.
3. **Gutenberg & Full Site Editing (FSE) Block** - drop any blocks inside the Sticky Block container (a Navigation menu, Button, Group, or Widget) or use per-block Selector Mode in posts, pages, and Site Editor template parts.

Unlike CSS `position: sticky`, which only works within its parent scroll container, the plugin works reliably in any layout. And when confinement is exactly what you want - a sidebar that follows the reader but stops at the end of its section - switch the block to the "Within parent container" mode.

= Key Features =

* **Universal Sitewide Sticky Rules (`WPWing -> Sticky Block`)** - configure one or more sitewide sticky elements for Classic Themes (Astra, GeneratePress, Storefront, Kadence), Page Builders (Elementor, Divi), and FSE themes with 1-click selector presets, page scope rules (Entire Site, Front Page, Posts, Pages, WooCommerce), and zero-overhead conditional loading.
* **Classic Editor & Page Builder Shortcode (`[wpwing_sticky]`)** - stick wrapped content or target any CSS selector in Classic Editor, Elementor, Divi, or widgets, loading the < 4 KB frontend script only when present.
* **Selector Mode (stick any existing element)** - target a theme header, navigation bar, or any existing DOM element using a CSS selector (for example `header.site-header` or `#masthead`) with the full sticky style, offset, breakpoint, and trigger set.
* **Ready-made patterns** — insert a Sticky Nav Bar, Cookie Notice Bar, Floating CTA, or Back to Top button pre-configured with sensible defaults, right from the block inserter.
* **Translations** — the editor UI is available in Spanish, French, and German, with more locales welcome via translate.wordpress.org.
* **Multiple sticky blocks per page** — place as many sticky blocks as you need, each with its own settings.
* **Container block** — nest any Gutenberg blocks inside: navigation, buttons, headings, images, widgets.
* **Top or bottom sticky** — choose whether the block locks to the top or bottom of the viewport. Cookie bars, chat widgets, and floating CTAs belong at the bottom.
* **Stick within parent container** - a per-block mode that keeps the block sticky only while its parent container is in view, then lets it scroll away with it. The classic sticky-sidebar pattern, no code required.
* **Flexible reveal triggers** - show the block immediately, after a pixel or percentage scroll threshold, or after a time delay. Pairs naturally with an entry transition for a smooth appear effect.
* **Dismissible** — add a close button so visitors can dismiss the block, and optionally remember the dismissal for a set number of days. Perfect for cookie bars and floating CTAs.
* **Dismiss button styling** - control the close button's icon color, background color, and size so it matches your design.
* **Sticky style preview in the editor** - a toolbar toggle applies your sticky-state styles to the block in the canvas, so you can design the stuck look without leaving the editor.
* **Top offset** — set how many pixels of space to leave between the sticky block and the top of the viewport.
* **Admin toolbar aware** — automatically shifts down for logged-in users who have the WordPress admin bar visible.
* **Z-index control** — fine-tune stacking order so the sticky block always sits above (or below) other elements.
* **Scroll direction mode** — choose "Always sticky" or "Only while scrolling up" (the pattern used by modern sticky headers that appear on the way back up).
* **Stop before an element** — un-stick the block before it overlaps a footer or another landmark, using a CSS selector (e.g. `#footer`).
* **Disable on mobile** — turn off sticky behaviour below a configurable viewport breakpoint (default 768 px).
* **Disable on desktop** — turn off sticky behaviour above a configurable viewport breakpoint. Useful for elements that should only float on smaller screens.
* **Sticky-state background color** — set a background color that only appears while the block is stuck, e.g. a solid white behind a transparent nav.
* **Sticky-state text color** — change the text color when sticky, so a transparent header with light text can switch to dark text on a white background.
* **Sticky-state shadow** — add a drop shadow (Small / Medium / Large) that appears only when the block is in sticky position.
* **Sticky-state padding (all sides)** — control top, bottom, left, and right padding independently, applied only while the block is stuck.
* **Sticky-state border** — add a Solid or Dashed border with custom width and color that appears only in the sticky state.
* **Sticky-state border radius** - round the block's corners only while it is stuck.
* **Sticky-state opacity** - make the block semi-transparent while it is stuck, for a subtle see-through floating bar.
* **Sticky-state min/max width** - set a minimum and/or maximum width the block should hold while stuck, so a nav bar or floating button doesn't stretch or shrink to an awkward size.
* **Full width when sticky** — instantly expand the block to span the full viewport width the moment it becomes sticky, ideal for navigation bars.
* **Entry & exit transition** — animate the block smoothly in and out of the sticky state with Fade, Slide down, or Fade + Slide, with a configurable duration.
* **Custom class when sticky** — add your own CSS classes to the block when it becomes sticky, for advanced theme integration.
* **State classes for developers** - the block always carries an `is-sticky` or `is-not-sticky` class, so your theme CSS can target both states without any JavaScript.
* **Block transforms** — convert any Group block into a Sticky Block (and back) directly in the editor, without rebuilding.
* **Accessibility** — set an `aria-label` on the sticky wrapper to give screen reader users useful context.
* **Zero dependencies** — no jQuery. The frontend script is plain JavaScript, under 4 KB minified.

= How to use =

1. In the block editor, search for **Sticky Block** and insert it anywhere on your page - or search for **Sticky Nav Bar**, **Cookie Notice Bar**, **Floating CTA**, or **Back to Top** to start from a ready-made preset.
2. Add blocks inside it — a Navigation block, a Button, a Group, anything you like.
3. Open the block settings panel on the right and adjust offset, z-index, scroll behaviour, and sticky-state styles.
4. Preview your page and scroll — the block will stick to the top (or bottom) of the viewport.

== Installation ==

= Automatic installation =

1. Go to **Plugins → Add New** in your WordPress admin.
2. Search for **Sticky Header & Floating Bar Block**.
3. Click **Install Now**, then **Activate**.

= Manual installation =

1. Download the plugin ZIP from WordPress.org.
2. Go to **Plugins → Add New → Upload Plugin**.
3. Upload the ZIP and activate.

== Frequently Asked Questions ==

= Does this work with Classic Themes (Astra, GeneratePress, Storefront, Kadence) and Page Builders (Elementor, Divi)? =

Yes. Go to **WPWing -> Sticky Block** in your WordPress admin to add a Global Sticky Rule targeting your theme's header or navigation menu (1-click presets for `#masthead`, `header.site-header`, `.wp-block-template-part`, `.site-header-primary-section`, and `#site-header` are built in). You can also use the `[wpwing_sticky]` shortcode inside Classic Editor, Elementor, or Divi.

= How does the `[wpwing_sticky]` shortcode work? =

Wrap any content with `[wpwing_sticky position="top" offset="0" z_index="100" full_width="true" sticky_bg="#ffffff" sticky_shadow="md"]Your content[/wpwing_sticky]`, or target an existing element with `[wpwing_sticky selector="#masthead" z_index="999" full_width="true"]`. Frontend assets are enqueued conditionally only on pages where the shortcode renders.

= Does it slow down pages where no sticky element is active? =

No. Global Sticky Rules use zero-overhead conditional loading: if no enabled rule matches the current page's scope (Entire Site, Front Page, Posts, Pages, or WooCommerce), the plugin outputs 0 bytes and does not enqueue `frontend.js` or `style-index.css`. When active, the vanilla JS engine is under 4 KB gzipped with zero dependencies.

= Can I stick my existing theme header without rebuilding it inside the block? =

Yes. Enable **Stick an existing element (Selector Mode)** in the Sticky Options sidebar and enter a CSS selector for your theme header (for example `header.site-header`, `#masthead`, or `.site-navigation`). The block hides itself on the frontend and applies all of your sticky settings directly to the matched element. If the selector matches nothing on a page, it degrades safely with no console errors.

= Can I add more than one sticky block on a page? =

Yes — you can place as many sticky blocks as you need on the same page. Each one has its own independent settings.

= Does it work with the full-site editor (FSE)? =

Yes. The block works in both the classic page/post editor and the full-site editor (Site Editor) in WordPress 5.9+.

= Why does my sticky block not work inside a column or group? =

If a parent element has `overflow: hidden` or `overflow: clip` set, `position: fixed` will be clipped to that container and may not behave as expected. Remove the overflow restriction on the parent, or move the sticky block outside the constrained container.

= Can I disable sticky behaviour on phones or only show it on mobile? =

Yes. Open the **Responsive** panel in the block settings. Enable "Disable sticky on mobile" to turn off sticky below a breakpoint (default: 768 px). Enable "Disable sticky on desktop" to turn it off above a breakpoint (default: 1024 px) — useful for elements that should only float on smaller screens.

= How do I build a sticky sidebar next to a long article? =

Place the Sticky Block inside the sidebar column, then set **Sticky mode** to "Within parent container" in the Sticky Options panel. The block follows the reader while the column is in view and scrolls away with it at the end - it never overlaps the content below. The parent column must be taller than the block itself.

= How do I make the block stop before the footer? =

Open the **Behavior** panel and enter a CSS selector in the "Stop before element" field — for example `#footer` or `.site-footer`. The block will un-stick before its bottom reaches that element.

= Will it conflict with my theme's sticky header? =

It should not conflict, but if both your theme and the plugin apply `position: fixed` to overlapping elements, adjust the **Z-index** setting in the block sidebar to control which element sits on top.

== Screenshots ==

1. The block in action on the frontend in sticky (fixed) position, styled with a background color, shadow, and dismiss button.
2. The Sticky Block and its four ready-made patterns in the block inserter.
3. A sticky block with inner content, previewing its sticky-state styles in the editor.
4. The block settings sidebar - Sticky Options, Behavior, Responsive, Accessibility, and Sticky State Styles panels.
5. Within parent container mode - a sidebar block that stays confined to its column and scrolls away at the end of the section.
6. The Floating CTA preset stuck in the corner of the viewport, widened to a minimum sticky width.
7. The Cookie Notice Bar preset stuck at the bottom of the viewport with a dismiss button.
8. Two independent sticky blocks - top and bottom - active on the same page, each with its own trigger and styles.
9. Universal Global Sticky Rules (WPWing -> Sticky Block) for Classic Themes, Page Builders, WooCommerce, and FSE, plus the [wpwing_sticky] shortcode reference.

== Changelog ==

= 2.18.0 - 23/12/2026 =
* New: Universal Sitewide Sticky Rules (`WPWing -> Sticky Block`) - stick any theme header, navigation menu, or element across Classic Themes (Astra, GeneratePress, Storefront, Kadence), Page Builders (Elementor, Divi), Gutenberg, and Full Site Editing (FSE) with 1-click theme selector presets (`#masthead`, `header.site-header`, `.wp-block-template-part`, `.site-header-primary-section`, `#site-header`) and display scopes (Entire Site, Front Page, Posts, Pages, WooCommerce).
* New: Classic Editor & Page Builder shortcode (`[wpwing_sticky]`) supporting both content wrapping and CSS selector mode with conditional asset loading.
* Improvement: Zero-overhead conditional frontend rendering - outputs 0 bytes and loads no scripts or styles on pages where no enabled global rule matches.
* Improvement: Added scroll-down sticky direction support (`scroll_direction="down"`) alongside always and scroll-up modes.
* Improvement: Renamed plugin to "Sticky Header, Menu & Floating Bar Block - WPWing" to reflect universal Classic Theme, Page Builder, Gutenberg, and FSE support (slug and existing blocks remain unchanged).
* Improvement: Added cleanup of `wpwing_sticky_block_global_rules` option on plugin uninstall.

= 2.17.1 - 16/12/2026 =
* Security: Added direct-access guard (`ABSPATH` check), restricted review prompt visibility and dismissal to `manage_options`, and gated debug review reset helpers behind `WP_DEBUG`.
* Improvement: Added `uninstall.php` to clean up plugin options on uninstall.
* Improvement: Verified compatibility with WordPress 7.2.
* Fix: Preserved pre-existing inline styles on sticky blocks and Selector Mode targets when unsticking instead of clearing all inline style properties.
* Fix: Prevented Selector Mode from self-targeting, targeting an ancestor of the marker block, or binding twice to the same element.
* Fix: Dynamically recalculated the WordPress admin bar offset, stuck width, and trigger position when resizing across breakpoints.
* Accessibility: Moved keyboard focus safely to the next focusable element or landmark before hiding a dismissed block, added `:focus-visible` outlines and reduced-motion rules for the dismiss button, and enforced a 24px minimum dismiss button size in the editor.
* Fix: Hid the inactive "Preview sticky styles in editor" sidebar toggle when Selector Mode is enabled.

= 2.17.0 - 09/12/2026 =
* New: Selector Mode - stick any existing element on the page (such as `header.site-header`, `#masthead`, or `.site-navigation`) using a CSS selector while reusing the full sticky style, offset, breakpoint, and trigger engine.
* New: Editor guardrails for Selector Mode - real-time CSS selector validation with clear warning and error notices in the sidebar and a visual placeholder in the block canvas.
* Improvement: Unmatched or invalid CSS selectors degrade cleanly on the frontend with zero console errors and hide the empty marker element.
* Improvement: Updated plugin row meta links to point directly to the online User Manual and Developer Docs on wpwing.com.

= 2.16.0 - 2026-11-26 =
* Improvement: Full compatibility and automated test coverage for block theme template parts (headers & footers in the Site Editor).
* Improvement: Verified and documented full-width sticky navigation and automatic admin toolbar offset inside template parts.
* Documentation: Added step-by-step recipe and FAQ guide for creating sticky site headers using block template parts.

= 2.15.0 - 2026-11-12 =
* New: Added quick-access Support and Documentation entry points to plugin action links and row meta on the Plugins screen.
* New: Added an unobtrusive, one-time review prompt in the block editor sidebar after 30 days of active use, permanently dismissible per site.

= 2.14.0 - 2026-10-29 =
* Improvement: Updated Spanish (es_ES), German (de_DE), and French (fr_FR) translations to 100% completion covering all block controls, sticky-state settings, and admin links.
* Improvement: Regenerated POT template and refreshed per-script JSON translation assets for WordPress editor internationalization.

= 2.13.0 - 2026-10-15 =
* Improvement: Plugin renamed to "Sticky Header & Floating Bar Block by WPWing" so it is easier to find in search. The slug and all existing blocks are unchanged.
* Improvement: Description now explains how the block differs from core `position: sticky`.
* New: Comparison section in the documentation - core sticky vs this block vs selector plugins.

= 2.12.0 - 2026-09-24 =
* New: Live interactive demo on WordPress Playground covering all four presets - Sticky Nav Bar, Cookie Notice Bar, Floating CTA, and Back to Top - with no install required.
* Improvement: Quick access to the interactive demo added to plugin action links and documentation.
* Improvement: Directory listing refreshed with use-case tags, refined description, and frontend-first preview screenshots.

= 2.11.0 - 2026-09-10 =
* New: Set a minimum and/or maximum width for the block while it is sticky, in the Sticky State Styles panel - keeps a nav bar or floating button from stretching or shrinking to an awkward size once it locks into place.

= 2.10.0 - 2026-09-01 =
* New: Four ready-made patterns - Sticky Nav Bar, Cookie Notice Bar, Floating CTA, and Back to Top - insertable from the block inserter, pre-configured with sensible defaults.
* New: Spanish, French, and German translations for the editor UI.

= 2.9.0 - 2026-08-25 =
* New: Choose when the block is revealed - immediately, after scrolling, or after a time delay.
* New: Set the scroll trigger in pixels or as a percentage of the page, useful for back-to-top buttons and floating CTAs.

= 2.8.0 - 2026-07-19 =
* New: "Within parent container" sticky mode - the block stays sticky only while its parent container is in view, then scrolls away with it. Build a sidebar that follows the reader alongside a long article and stops at the end of the section - no code, no overlap with the content below.
* New: Pick the mode per block in the Sticky Options panel. The default "Whole page" mode behaves exactly as before, so existing blocks are unaffected.
* Improvement: Settings that only make sense in whole-page mode (reveal triggers, scroll direction, stop-before element, full width, and transitions) now step aside while container mode is selected, with a short note explaining why - the parent's edges already decide when the block sticks and releases.
* Fix: Blocks with a dismiss button enabled never actually stuck - a stylesheet rule that positions the close button was silently overriding the sticky positioning, so the block scrolled away with the page. Dismissible blocks now stick correctly in both modes.

= 2.7.0 - 2026-07-12 =
* New: Style the dismiss button - pick the icon color, background color, and size of the close button so it fits your design instead of the default grey ×.
* New: Preview sticky styles without leaving the editor - a new eye toggle in the block toolbar (also available in the Sticky State Styles panel) applies your sticky-state background, text color, shadow, border, padding, opacity, and scale to the block in the canvas.

= 2.6.0 - 2026-07-05 =
* New: Choose how far the visitor must scroll before the block sticks. Set a pixel distance in the Behavior panel and the block waits until then - ideal for bars that should appear only after the intro has scrolled by.
* New: Set the block's opacity while it is sticky - a subtle see-through effect for floating bars that lets the page show through.
* New: Round the block's corners while it is sticky with a new border radius control - perfect companion to the sticky background and shadow.
* New: The block now always carries an is-sticky or is-not-sticky CSS class, so theme developers can style both states without writing any JavaScript.
* Fix: For logged-in users on screens between 600 and 782 pixels wide, the block sat too far from the top because it reserved space for the admin toolbar - but at those sizes the toolbar scrolls away with the page. The offset now applies only where the toolbar is actually fixed.
* Fix: Lazy-loaded images, embeds, and expanding sections could silently shift the page after load and make the block stick at the wrong scroll position. The trigger point is now recalculated automatically whenever the page layout changes.

= 2.5.0 - 2026-06-28 =
* New: Add a close button so visitors can dismiss the block, and optionally remember that choice for a set number of days. The missing piece for cookie bars and floating CTAs - now built with no code.
* Fix: Turning on "Full width when sticky" could push a thin horizontal scrollbar onto the page and nudge the layout sideways the moment the block stuck. The bar now spans the visible width exactly, with no overflow or shift.
* Fix: The plugin now honours the visitor's "reduce motion" system setting. When that setting is on, the block snaps cleanly into and out of its sticky position instead of fading or sliding - more comfortable for people sensitive to movement.
* Fix: When using the scale effect, the block now stays anchored to the edge it sticks to as it shrinks, instead of drifting away and leaving a small gap.

= 2.4.0 - 2026-06-21 =
* New: A popular design pattern is a logo or nav bar that shrinks slightly once the visitor starts scrolling - it signals that the header has switched modes without any jarring jump. You can now build this without writing a line of CSS: set a scale percentage in the block settings and the block smoothly reduces in size the moment it becomes sticky.
* New: You can now choose how your transition animation feels, not just how long it takes. Pick from five motion curves - a gentle ease in, a soft ease out, or a steady linear pace - to match the animation to the mood of your site.
* New: If you are a developer building on top of this plugin, the block now announces when it sticks and when it releases. You can listen for those moments in JavaScript and react to them - useful for triggering analytics, syncing other animations, or updating navigation state elsewhere on the page.
* Fix: When using a scale combined with a fade transition, the block would briefly snap back to its original size at the very end of the exit animation. It now smoothly returns to full size as it fades out, so the transition looks clean from start to finish.

= 2.3.0 - 2026-06-14 =
* New: Your sticky block can now lock to the bottom of the viewport instead of the top. Cookie consent bars, floating chat widgets, and mobile call-to-action strips all belong at the bottom — now you can build them without any custom code.
* New: A new "Show only after scrolling" toggle hides the block entirely at page load and reveals it only after the user has scrolled past it. Pair it with an entry transition for a smooth appear effect — ideal for back-to-top buttons and floating CTAs.
* New: You can now disable sticky behaviour on desktop — the counterpart to the existing mobile disable. Handy for elements that only make sense as floating buttons on small screens.
* Fix: Sticky was being disabled at exactly the mobile breakpoint width instead of below it, causing a one-pixel gap where the setting had no effect. The breakpoint now behaves consistently with its label.
* Fix: Resizing the window during the exit animation could corrupt the scroll trigger point, causing the block to snap straight back into sticky position. The trigger is now only recalculated once the block has fully returned to its natural position.
* Fix: The transition control in the editor was still labelled "Entry transition" even though it has driven both entry and exit animations since version 2.2.0.

= 2.2.0 - 2026-06-07 =
* New: Your sticky bar now animates out the same way it came in. If you chose a Fade or Slide entry, the exit now matches — no more jarring snap when the block leaves the sticky position.
* New: You can now control the spacing on all four sides of your sticky block, not just the top. Handy when your sticky nav feels cramped once it locks to the screen.
* New: Add a border that only appears when your block is stuck — a clean way to draw a visual line between a sticky header and the content scrolling beneath it. Choose Solid or Dashed, set a thickness and a color.
* New: Enter a CSS class name and it gets added automatically when the block sticks, then removed when it scrolls back to its normal position. Useful for applying custom styles from your theme.
* New: You can now switch any existing Group block into a Sticky Block — and back — with a single click in the editor. All the content inside is kept exactly as it was.

= 2.1.0 =
* New: Your sticky block can now glide into view instead of snapping into place. Choose Fade, Slide down, or both together — and set how fast the animation plays.
* New: One toggle makes your sticky block stretch edge to edge the moment it becomes sticky. Great for navigation bars that need to span the full width of the screen.
* New: Set a different text color for when the block is sticky. Pair it with a sticky background color to build the popular transparent-to-solid header effect.

= 2.0.0 =
* New: Place more than one sticky block on the same page — each with its own independent settings.
* New: Choose whether your block stays sticky all the time, or only reappears when the visitor scrolls back up.
* New: Tell the block to stop sticking before it reaches your footer, so it never overlaps the bottom of your page.
* New: Turn off sticky behavior on phones with a single toggle, and choose exactly which screen width counts as mobile.
* New: Set a background color that only shows when the block is stuck — ideal for a transparent header that needs a solid fill once it leaves the top of the page.
* New: Add a shadow under the block when it is sticky — a subtle touch that helps it stand out from the content below.
* New: Add extra padding above your content when the block is stuck.
* New: Give the sticky wrapper a label that screen readers can announce, so visitors using assistive technology know what it is.
* Improvement: The plugin no longer requires jQuery — it now loads a small, fast script only on pages where you have placed a sticky block.
* Improvement: Scrolling feels smoother and more responsive than before.
* Fix: The block no longer briefly flickers into the wrong position when scrolling near the footer stop point.
* Fix: The sticky position is now correctly recalculated when the page layout changes — for example after an image loads or the browser window is resized.

= 1.0.1 =
* Fix: Minor fixes.

= 1.0.0 =
* New: Initial release.

# User Manual - Sticky Header & Floating Bar Block by WPWing

Welcome to **Sticky Header & Floating Bar Block by WPWing**! This guide shows you how to create sticky navigation headers, floating call-to-action buttons, cookie notice bars, and sticky sidebars in the WordPress Block Editor - with no coding required.

---

## 1. Requirements & Installation

### Requirements

- **WordPress:** Version 5.8 or higher (works in both the Post/Page Editor and the Site Editor)
- **PHP:** Version 7.4 or higher

### Option A: Install from Your WordPress Dashboard (Recommended)

1. Log in to your site and go to **WP Admin > Plugins > Add New**.
2. In the search box, type **Sticky Header & Floating Bar Block**.
3. Locate **Sticky Header & Floating Bar Block by WPWing** and click **Install Now**.
4. Once installed, click **Activate**.

### Option B: Upload the Plugin ZIP File Manually

1. Download the plugin ZIP file to your computer.
2. Go to **WP Admin > Plugins > Add New > Upload Plugin**.
3. Click **Choose File**, select the ZIP file, and click **Install Now**.
4. Click **Activate Plugin**.

> **Tip:** After activation, you will see quick links for **Live Demo**, **Documentation**, and **Support** right under the plugin name on **WP Admin > Plugins**. There is no separate settings page to configure - all controls live directly inside the WordPress Block Editor.

---

## 2. Getting Started - First-Time Setup Checklist

Follow this quick checklist to publish your first sticky block in under two minutes:

- [ ] **Open any page, post, or Site Editor template** where you want a sticky element.
- [ ] **Insert the block:** Click the **+** (Block Inserter) button and search for **sticky**.
- [ ] **Choose a starting point:** Pick the blank **Sticky Block for Gutenberg** container or one of the four ready-made presets (**Sticky Nav Bar**, **Cookie Notice Bar**, **Floating CTA**, or **Back to Top**).
- [ ] **Add your content inside:** Drop any WordPress blocks inside (buttons, text, navigation menu, logo, or newsletter form).
- [ ] **Configure sticky settings:** Select the outer **Sticky Block for Gutenberg** block, open the **Settings** sidebar on the right, and switch to the **Block** tab.
- [ ] **Preview your sticky design:** Turn on **Preview sticky styles in editor** (or click the eye icon in the block toolbar) to see how your colors, padding, and shadow look when stuck.
- [ ] **Save and test:** Click **Save** or **Publish**, then view the page on the front end and scroll down to see your sticky block in action.

---

## 3. Task-Based How-To Guides

### Guide 1: Insert a Sticky Block or Ready-Made Preset

The plugin comes with a blank sticky container plus four pre-configured presets you can drop straight onto any page.

**Click path:**
`WP Admin > Pages (or Posts) > Edit Page > Click + (Block Inserter) > Search "sticky" > Click a block or preset`

You will see five options in the inserter:

- **Sticky Block for Gutenberg** - An empty sticky container where you can place any blocks.
- **Sticky Nav Bar** - A full-width top bar with a Site Title and Navigation menu, white sticky background, small shadow, and high stacking order (`Z-index: 100`).
- **Cookie Notice Bar** - A full-width dark bar pinned to the bottom of the screen with an "Accept" button and a close (`x`) button remembered for 30 days.
- **Floating CTA** - A corner-anchored "Get Started" button that appears after scrolling 30% down the page and can be dismissed for 7 days.
- **Back to Top** - A pill-shaped "Back to top" button anchored to the bottom corner that appears after scrolling 20% down the page.

![Block inserter showing Sticky Block for Gutenberg and its four ready-made presets](screenshots/block-inserter-presets.png)

> **Shortcut:** Already built a layout inside a standard WordPress **Group** block? Select the **Group** block, click the **Group icon** at the far left of the block toolbar, and choose **Sticky Block for Gutenberg** under **Transform to**. You can transform it back to a Group block at any time without losing your content.

---

### Guide 2: Create a Sticky Top Bar or Site Header

Keep an announcement bar, reading bar, or site navigation visible at the top of the screen as visitors scroll.

**Click path:**
`Editor > Select Sticky Block for Gutenberg > Settings Sidebar > Block Tab > Sticky Options`

1. Set **Sticky mode** to **Whole page (viewport)**.
2. Set **Sticky position** to **Top**.
3. Adjust **Space from top (px)** if you want a gap between the top edge of the screen and your bar (leave at `0` for flush top).
4. Leave **Account for admin toolbar** toggled **ON** so the WordPress admin bar does not cover your sticky header while you are logged in.
5. Increase **Z-index** (for example, `100`) if your sticky bar ever slips behind images or other elements on your page.
6. Click **Save** or **Publish**.

![Sticky Options panel in the Gutenberg block inspector](screenshots/block-inspector-sticky-options.png)

> **Using a Block Theme?** To make your site header sticky across your entire website, go to **WP Admin > Appearance > Editor > Patterns > Header**, wrap your header content inside **Sticky Block for Gutenberg**, turn **Full width when sticky** ON under **Sticky State Styles**, and save.

Here is how a styled top sticky bar appears to visitors as they scroll down an article:

![Top sticky bar active on scroll on the frontend with dark background, shadow, and dismiss button](screenshots/frontend-top-sticky-bar.png)

---

### Guide 3: Build a Sticky Sidebar That Stops at the End of a Section

If you have a two-column layout (such as a long blog post next to a table of contents or promo card), you can keep the sidebar sticky only while the reader is inside that section.

**Click path:**
`Editor > Place Sticky Block inside your sidebar Column > Settings Sidebar > Block Tab > Sticky Options > Sticky mode > Within parent container`

1. Create a **Columns** block with your long content in one column and a **Sticky Block for Gutenberg** in the sidebar column.
2. Select the **Sticky Block for Gutenberg** block.
3. Open **Sticky Options** and change **Sticky mode** to **Within parent container**.
4. Set **Space from top (px)** (for example, `24`) to give the sidebar breathing room from the top of the browser window.
5. Click **Save** or **Publish**.

> **Important:** The parent column must be taller than the sticky block inside it so there is room for the block to travel as visitors scroll.

![Sticky sidebar block staying confined to its column alongside an article](screenshots/frontend-sticky-sidebar.png)

---

### Guide 4: Reveal a Floating Bar After Scrolling or After a Time Delay

Instead of showing a floating offer or button right away, you can reveal it only after a visitor scrolls down the page or spends a few seconds reading.

**Click path:**
`Editor > Select Sticky Block for Gutenberg > Settings Sidebar > Block Tab > Behavior`

1. Open the **Behavior** panel.
2. Under **Reveal**, choose one of three options:
   - **Immediately** - Visible in its normal spot right away and sticks as soon as the visitor scrolls past it.
   - **After scrolling** - Hidden until the visitor scrolls past a chosen distance. Set **Trigger unit** to **Pixels** (and set **Scroll trigger offset (px)**) or **Percentage of page** (and set **Scroll trigger (%)**, such as `30`).
   - **After time delay** - Hidden until the visitor has been on the page for a set number of seconds. Adjust **Delay (seconds)** from `1` to `60`.
3. Optional: Set **Stick when** to **Only while scrolling up** if you want a smart sticky header that hides while reading down and reappears when scrolling back up.
4. Optional: Enter a landmark in **Stop before element (CSS selector)** (such as `#footer`) to un-stick the block before it reaches your site footer.

![Behavior panel in the Gutenberg block inspector showing Reveal, Stick when, and Stop before controls](screenshots/block-inspector-behavior.png)

Here is how the **Floating CTA** preset looks when revealed in the bottom-right corner after scrolling 30% of the page:

![Floating CTA preset anchored in the bottom-right corner of the viewport](screenshots/frontend-floating-cta.png)

---

### Guide 5: Add a Dismissible Cookie Notice Bar at the Bottom

Let visitors close a cookie notice or promotional strip - and optionally remember their choice so it stays hidden on return visits.

**Click path:**
`Editor > Select Sticky Block for Gutenberg > Settings Sidebar > Block Tab > Sticky Options > Sticky position > Bottom`, then `Behavior > Show a dismiss (x) button > Toggle ON`

1. In **Sticky Options**, set **Sticky position** to **Bottom** (and adjust **Space from bottom (px)** if desired).
2. Open **Behavior** and toggle **Show a dismiss (x) button** **ON**.
3. Set **Remember dismissal for (days)**:
   - `0` keeps the bar hidden until the visitor closes their browser tab/session.
   - Any number from `1` to `365` (such as `30`) remembers the dismissal across visits for that many days.
4. Customize the close button appearance right below:
   - **Dismiss button position:** Choose **Right** or **Left**.
   - **Dismiss button size (px):** Adjust from `16` to `48`.
   - **Dismiss icon color** and **Dismiss button background:** Pick colors that contrast clearly with your bar.
5. Click **Save** or **Publish**.

![Cookie Notice Bar preset anchored to the bottom of the viewport with Accept and dismiss buttons](screenshots/frontend-cookie-notice-bar.png)

---

### Guide 6: Style How Your Block Looks While Sticky (and Preview Live)

You can give your block a completely different look once it sticks - for example, turning a transparent header into a solid colored bar with a subtle shadow and smooth fade-in animation.

**Click path:**
`Editor > Select Sticky Block for Gutenberg > Settings Sidebar > Block Tab > Sticky State Styles`

1. Open the **Sticky State Styles** panel.
2. Toggle **Preview sticky styles in editor** **ON** (or click the **eye icon** labeled **Preview sticky styles** in the block toolbar) so you can see your changes live on the canvas.
3. Choose your sticky-state appearance:
   - **Background color when sticky** and **Text color when sticky**
   - **Opacity when sticky (%)** for a semi-transparent floating bar
   - **Shadow when sticky** (**None**, **Small**, **Medium**, or **Large**)
   - **Padding when sticky (px)** for top, right, bottom, and left sides
   - **Border when sticky** (**None**, **Solid**, or **Dashed**), plus **Border width (px)**, **Border color when sticky**, and **Border radius when sticky (px)**
   - **Full width when sticky** to stretch the bar edge-to-edge when stuck
   - **Min width when sticky (px)** and **Max width when sticky (px)** to control sizing
   - **Scale when sticky (%)** to gently shrink a header or logo when scrolled
   - **Entry & exit transition** (**None**, **Fade**, **Slide**, or **Fade + Slide**), plus **Transition duration (ms)** and **Transition easing**
4. Toggle **Preview sticky styles in editor** back **OFF** when you want to view the unstuck appearance again, then **Save** or **Publish**.

![Sticky State Styles panel in the Gutenberg block inspector](screenshots/block-inspector-sticky-styles.png)

With **Preview sticky styles in editor** turned ON, the block canvas shows your sticky background, text color, padding, and dismiss button right inside the editor:

![Sticky block inside the editor canvas with sticky-state styles previewed](screenshots/editor-sticky-style-preview.png)

---

### Guide 7: Control Mobile/Desktop Visibility, Accessibility, and Multiple Blocks

You can place as many sticky blocks on a single page as you need (for example, a top bar and a bottom bar at the same time), and control which screen sizes each block sticks on.

**Click path:**
`Editor > Select Sticky Block for Gutenberg > Settings Sidebar > Block Tab > Responsive / Accessibility / Advanced`

- **Turn off sticky on phones:** Open **Responsive**, toggle **Disable sticky on mobile** **ON**, and adjust **Mobile breakpoint (px)** (default `768`).
- **Show sticky only on phones/tablets:** Open **Responsive**, toggle **Disable sticky on desktop** **ON**, and adjust **Desktop breakpoint (px)** (default `1024`).
- **Improve screen reader accessibility:** Open **Accessibility** and enter a short description in **ARIA label** (for example, `Site navigation` or `Cookie notice`).
- **Add custom styling classes:** Open **Advanced** and enter one or more space-separated names in **CSS class when sticky** if your designer or theme provides custom styles.

![Responsive, Accessibility, and Advanced panels in the Gutenberg block inspector](screenshots/block-inspector-responsive-advanced.png)

Multiple sticky blocks on the same page work independently, each with its own position, trigger, and styling:

![Two independent sticky blocks active on the same page, one at the top and one at the bottom](screenshots/frontend-multiple-sticky-blocks.png)

---

## 4. Settings Reference Table

All controls are located in **Editor > Select Sticky Block for Gutenberg > Settings Sidebar > Block Tab**.

### Sticky Options Panel

| Setting Label | Default Value | What It Does |
| --- | --- | --- |
| **Sticky mode** | `Whole page (viewport)` | Choose whether the block stays stuck across the whole page or only **Within parent container** (ideal for sidebars). |
| **Sticky position** | `Top` | Pin the block to the **Top** or **Bottom** edge of the screen. |
| **Space from top (px)** | `0` | Gap in pixels (`0`-`300`) from the top edge when **Sticky position** is **Top**. |
| **Space from bottom (px)** | `0` | Gap in pixels (`0`-`300`) from the bottom edge when **Sticky position** is **Bottom**. |
| **Account for admin toolbar** | `ON` (`true`) | Automatically shifts top-sticky blocks below the WordPress admin bar for logged-in users. |
| **Z-index** | `1` | Controls stacking order (`-100` to `1000`). Higher numbers sit on top of other page elements. |

### Behavior Panel

*(Note: Reveal, Stick when, and Stop before options apply to Whole page mode only.)*

| Setting Label | Default Value | What It Does |
| --- | --- | --- |
| **Reveal** | `Immediately` | Choose when the block appears: **Immediately**, **After scrolling**, or **After time delay**. |
| **Delay (seconds)** | `0` (`1`-`60` when active) | Seconds to wait before revealing the block (shown when **Reveal** is **After time delay**). |
| **Trigger unit** | `Pixels` | Choose whether scroll distance is measured in **Pixels** or **Percentage of page** (shown when **Reveal** is **After scrolling**). |
| **Scroll trigger offset (px)** | `0` | Pixels the visitor must scroll (`0`-`2000`) before the block sticks (when **Trigger unit** is **Pixels**). |
| **Scroll trigger (%)** | `0` (`1`-`100` when active) | Percentage of the page the visitor must scroll before the block appears (when **Trigger unit** is **Percentage of page**). |
| **Stick when** | `Always` | Choose **Always** or **Only while scrolling up** (hides while scrolling down, reappears on scroll up). |
| **Stop before element (CSS selector)** | *(empty)* | Un-sticks the block when it reaches a matching element on the page (for example, `#footer` or `.site-footer`). |
| **Show a dismiss (x) button** | `OFF` (`false`) | Adds a close button so visitors can hide the block. |
| **Remember dismissal for (days)** | `0` | Days (`0`-`365`) to keep the block hidden after dismissal. `0` hides it until the browser session ends. |
| **Dismiss button position** | `Right` | Places the close button on the **Right** or **Left** side of the block. |
| **Dismiss button size (px)** | `24` | Diameter of the circular close button (`16`-`48`). |
| **Dismiss icon color** | *(none / inherits text)* | Color of the `x` icon inside the close button. |
| **Dismiss button background** | *(none / transparent)* | Background color behind the close button. |

### Responsive Panel

| Setting Label | Default Value | What It Does |
| --- | --- | --- |
| **Disable sticky on mobile** | `OFF` (`false`) | Turns off sticky behavior on smaller screens. |
| **Mobile breakpoint (px)** | `768` | Sticky turns off when the screen is narrower than this width (`320`-`1200`). |
| **Disable sticky on desktop** | `OFF` (`false`) | Turns off sticky behavior on larger screens. |
| **Desktop breakpoint (px)** | `1024` | Sticky turns off when the screen is wider than this width (`600`-`1920`). |

### Sticky State Styles Panel

| Setting Label | Default Value | What It Does |
| --- | --- | --- |
| **Preview sticky styles in editor** | `OFF` (`false`) | Temporarily previews your sticky-state styles inside the editor canvas (does not affect the live site). |
| **Background color when sticky** | *(none)* | Background color applied only while the block is stuck. |
| **Text color when sticky** | *(none)* | Text color applied only while the block is stuck. |
| **Opacity when sticky (%)** | `100` | Transparency level (`10`-`100`) while stuck. `100` is fully solid. |
| **Shadow when sticky** | `None` | Drop shadow applied while stuck: **None**, **Small**, **Medium**, or **Large**. |
| **Padding when sticky (px)** | `0` on all sides | Top, right, bottom, and left inner spacing applied only while stuck. |
| **Border when sticky** | `None` | Adds a **Solid** or **Dashed** border only while stuck. |
| **Border width (px)** | `1` | Thickness of the sticky border (`1`-`10`). |
| **Border color when sticky** | *(none)* | Color of the sticky border. |
| **Border radius when sticky (px)** | `0` | Rounds the corners (`0`-`50`) while stuck. |
| **Full width when sticky** | `OFF` (`false`) | Stretches the block across the full width of the browser window when stuck (Whole page mode only). |
| **Min width when sticky (px)** | `0` | Minimum width (`0`-`1920`) while stuck. `0` means no minimum. |
| **Max width when sticky (px)** | `0` | Maximum width (`0`-`1920`) while stuck. `0` means no maximum. |
| **Scale when sticky (%)** | `100` | Shrinks the block (`50`-`100`) while stuck - useful for compact sticky headers. |
| **Entry & exit transition** | `None` | Animation when entering and leaving the sticky state: **None**, **Fade**, **Slide**, or **Fade + Slide** (Whole page mode only). |
| **Transition duration (ms)** | `300` | Speed of the animation in milliseconds (`50`-`600`). |
| **Transition easing** | `Ease (default)` | Animation feel: **Ease (default)**, **Ease in**, **Ease out**, **Ease in-out**, or **Linear**. |

### Accessibility Panel

| Setting Label | Default Value | What It Does |
| --- | --- | --- |
| **ARIA label** | *(empty)* | Adds a descriptive label for screen readers (for example, `Site navigation`). Leave blank to omit. |

### Advanced Panel

| Setting Label | Default Value | What It Does |
| --- | --- | --- |
| **CSS class when sticky** | *(empty)* | Adds one or more custom CSS class names (separated by spaces) only while the block is stuck. |

---

## 5. Common Troubleshooting & FAQs

### 1. Why is my sticky block going behind other content on the page?

Your theme's header, images, or popups may have a higher stacking order. Select your **Sticky Block for Gutenberg** block, open **Sticky Options**, and raise the **Z-index** slider (for example, to `100` or `500`), then save.

### 2. Why does my "Within parent container" sticky sidebar not stick?

There are two common causes:
- **Parent height:** The column or group holding the sticky block must be taller than the sticky block itself. Make sure the neighboring column has enough content to scroll past.
- **Hidden overflow:** If a parent container or your theme applies `overflow: hidden`, the browser prevents container-mode sticky blocks from sticking. Move the block out of any clipped wrapper or switch **Sticky mode** to **Whole page (viewport)**.

### 3. Why is my sticky block hidden when the page loads?

Check the **Behavior** panel under **Reveal**. If **Reveal** is set to **After scrolling** or **After time delay**, the block intentionally stays hidden until the visitor scrolls past the trigger threshold or the timer finishes. Switch **Reveal** to **Immediately** if you want the block visible right away.

### 4. I clicked the dismiss (`x`) button while testing, and now my block won't reappear!

When **Show a dismiss (x) button** is enabled, your browser remembers that you closed the block (for the current session if **Remember dismissal for (days)** is `0`, or for the configured number of days). To see it again immediately, open the page in a private/incognito window or clear your browser's site data for that page.

### 5. Why aren't my Fade or Slide animations playing?

Check two things:
- **Sticky mode:** Entry and exit transitions only apply in **Whole page (viewport)** mode, not **Within parent container** mode.
- **Reduced Motion setting:** For accessibility, the plugin automatically respects your device's "Reduce motion" setting. If reduced motion is turned on in your operating system, blocks snap cleanly into place without sliding or fading.

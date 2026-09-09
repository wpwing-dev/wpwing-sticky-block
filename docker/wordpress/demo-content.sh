#!/bin/sh
set -eu

WP_PATH=/var/www/html

if [ "${1:-}" = "reset" ]; then
	for slug in sticky-demo-article sticky-demo-sidebar sticky-demo-reveal sticky-demo-multiple sticky-demo-floating-cta sticky-demo-cookie-notice; do
		existing_id=$(wp --path="$WP_PATH" post list \
			--post_type=page \
			--name="$slug" \
			--format=ids \
			--allow-root | awk '{print $1}')
		if [ -n "$existing_id" ]; then
			wp --path="$WP_PATH" post delete "$existing_id" --force --allow-root >/dev/null
			echo "Removed demo page: $slug"
		fi
	done
fi

ensure_page() {
	slug=$1
	title=$2
	content=$3
	existing_id=$(wp --path="$WP_PATH" post list \
		--post_type=page \
		--name="$slug" \
		--format=ids \
		--allow-root | awk '{print $1}')

	if [ -n "$existing_id" ]; then
		echo "Demo page exists: $slug"
		return
	fi

	wp --path="$WP_PATH" post create \
		--post_type=page \
		--post_status=publish \
		--post_name="$slug" \
		--post_title="$title" \
		--post_content="$content" \
		--allow-root >/dev/null
	echo "Created demo page: $slug"
}

# The wpwing/sticky-block markup below is generated via wp.blocks.serialize() in a live
# editor (not hand-typed) so it matches save.js byte-for-byte - attribute order and the
# wrapping class position both affect WordPress's block-validation comparison, so hand-typed
# approximations trigger a false "Block contains unexpected or invalid content" warning when
# the page is reopened in the editor.

article_content=$(cat <<'EOF'
<!-- wp:wpwing/sticky-block {"revealMode":"scroll","scrollTriggerType":"percent","scrollTriggerPercent":20,"stickyBackground":"#17324d","stickyShadow":"md","stickyPaddingTop":12,"stickyTextColor":"#ffffff","stickyPaddingBottom":12,"stickyPaddingLeft":20,"stickyPaddingRight":20,"dismissible":true} -->
<div data-reveal-mode="scroll" data-scroll-trigger-type="percent" data-scroll-trigger-percent="20" data-top-space="0" data-check-for-admin="true" data-z-index="1" data-scroll-direction="always" data-sticky-bg="#17324d" data-sticky-shadow="md" data-sticky-padding-top="12" data-sticky-text-color="#ffffff" data-sticky-padding-bottom="12" data-sticky-padding-left="20" data-sticky-padding-right="20" data-dismissible="true" data-dismiss-expiry="0" class="wp-block-wpwing-sticky-block"><button type="button" class="wpwing-sticky-dismiss wpwing-sticky-dismiss--right" aria-label="Dismiss"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="2" fill="none"></path></svg></button><!-- wp:paragraph -->
<p><strong>Reading progress bar</strong> - Scroll past 20 percent to reveal this top sticky block.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:wpwing/sticky-block -->

<!-- wp:heading {"level":1} -->
<h1>Long Article Demo</h1>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p>This page provides realistic vertical space for testing sticky behavior. It includes headings, paragraphs, lists, and repeated sections so the sticky block can be observed during a long scroll.</p>
<!-- /wp:paragraph -->
EOF
)

for section in 1 2 3 4 5 6 7 8 9 10; do
	article_content="$article_content
<!-- wp:heading {\"level\":2} -->
<h2>Article section $section</h2>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p>Sticky interfaces need to behave well while content changes around them. This section gives the page enough height to test offsets, transitions, resize handling, and the moment when a block enters or leaves the viewport.</p>
<!-- /wp:paragraph -->
<!-- wp:list -->
<ul><li>Scroll up and down across the trigger point.</li><li>Resize the browser while the block is sticky.</li><li>Compare the top offset with the visible content.</li></ul>
<!-- /wp:list -->"
done

sidebar_content=$(cat <<'EOF'
<!-- wp:heading {"level":1} -->
<h1>Sticky Sidebar Demo</h1>
<!-- /wp:heading -->
<!-- wp:columns -->
<div class="wp-block-columns"><!-- wp:column {"width":"68%"} -->
<div class="wp-block-column" style="flex-basis:68%"><!-- wp:heading {"level":2} --><h2>Article column</h2><!-- /wp:heading -->
<!-- wp:paragraph --><p>This column is deliberately long so the neighboring sticky block has a parent container taller than itself.</p><!-- /wp:paragraph -->
<!-- wp:paragraph --><p>Use this page to test the Within parent container mode. The block should stick inside the columns area and scroll away when the parent ends.</p><!-- /wp:paragraph -->
<!-- wp:paragraph --><p>More content keeps the layout tall enough to inspect the complete lifecycle. Repeat the scroll several times and resize the window between passes.</p><!-- /wp:paragraph -->
<!-- wp:paragraph --><p>Additional content helps expose overflow and positioning issues in themes and nested layout blocks.</p><!-- /wp:paragraph --></div>
<!-- /wp:column -->
<!-- wp:column {"width":"32%"} -->
<div class="wp-block-column" style="flex-basis:32%"><!-- wp:wpwing/sticky-block {"stickyMode":"container","stickyBackground":"#f0b429","stickyShadow":"md","stickyPaddingTop":16,"stickyPaddingBottom":16,"stickyPaddingLeft":16,"stickyPaddingRight":16} -->
<div data-sticky-mode="container" data-top-space="0" data-check-for-admin="true" data-z-index="1" data-scroll-direction="always" data-sticky-bg="#f0b429" data-sticky-shadow="md" data-sticky-padding-top="16" data-sticky-padding-bottom="16" data-sticky-padding-left="16" data-sticky-padding-right="16" class="wp-block-wpwing-sticky-block"><!-- wp:paragraph -->
<p><strong>Sidebar block</strong></p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Confined to the parent.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:wpwing/sticky-block --></div>
<!-- /wp:column --></div>
<!-- /wp:columns -->
EOF
)

reveal_content=$(cat <<'EOF'
<!-- wp:heading {"level":1} -->
<h1>Reveal Trigger Demo</h1>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p>Use the editor to switch this block between immediate, scroll, percentage, and delayed reveal modes.</p>
<!-- /wp:paragraph -->
<!-- wp:wpwing/sticky-block {"revealMode":"delay","revealDelay":3,"stickyBackground":"#23645a","stickyShadow":"lg","stickyPaddingTop":12,"stickyTextColor":"#ffffff","stickyPaddingBottom":12,"stickyPaddingLeft":20,"stickyPaddingRight":20,"stickyPosition":"bottom"} -->
<div data-reveal-mode="delay" data-reveal-delay="3" data-top-space="0" data-check-for-admin="true" data-z-index="1" data-scroll-direction="always" data-sticky-bg="#23645a" data-sticky-shadow="lg" data-sticky-padding-top="12" data-sticky-text-color="#ffffff" data-sticky-padding-bottom="12" data-sticky-padding-left="20" data-sticky-padding-right="20" data-sticky-position="bottom" data-bottom-space="0" class="wp-block-wpwing-sticky-block"><!-- wp:paragraph -->
<p><strong>Delayed bottom CTA</strong> - this appears three seconds after page load.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:wpwing/sticky-block -->
<!-- wp:spacer {"height":"900px"} -->
<div style="height:900px" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->
<!-- wp:paragraph -->
<p>After the delay, continue scrolling to verify that the normal bottom sticky position and spacing still work.</p>
<!-- /wp:paragraph -->
EOF
)

multiple_content=$(cat <<'EOF'
<!-- wp:heading {"level":1} -->
<h1>Multiple Sticky Blocks Demo</h1>
<!-- /wp:heading -->
<!-- wp:wpwing/sticky-block {"revealMode":"scroll","stickyBackground":"#17324d","stickyPaddingTop":10,"stickyTextColor":"#ffffff","stickyPaddingBottom":10,"stickyPaddingLeft":16,"stickyPaddingRight":16,"scrollTriggerOffset":300} -->
<div data-reveal-mode="scroll" data-top-space="0" data-check-for-admin="true" data-z-index="1" data-scroll-direction="always" data-sticky-bg="#17324d" data-sticky-padding-top="10" data-sticky-text-color="#ffffff" data-sticky-padding-bottom="10" data-sticky-padding-left="16" data-sticky-padding-right="16" data-scroll-trigger-offset="300" class="wp-block-wpwing-sticky-block"><!-- wp:paragraph -->
<p><strong>Top block</strong> - reveals after 300 pixels.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:wpwing/sticky-block -->
<!-- wp:paragraph -->
<p>Scroll through this page to test multiple independent blocks. Each block should maintain its own trigger, position, styles, and sticky events.</p>
<!-- /wp:paragraph -->
<!-- wp:spacer {"height":"700px"} -->
<div style="height:700px" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->
<!-- wp:wpwing/sticky-block {"stickyBackground":"#8f3b3b","stickyPaddingTop":10,"stickyTextColor":"#ffffff","stickyPaddingBottom":10,"stickyPaddingLeft":16,"stickyPaddingRight":16,"stickyPosition":"bottom","dismissible":true} -->
<div data-top-space="0" data-check-for-admin="true" data-z-index="1" data-scroll-direction="always" data-sticky-bg="#8f3b3b" data-sticky-padding-top="10" data-sticky-text-color="#ffffff" data-sticky-padding-bottom="10" data-sticky-padding-left="16" data-sticky-padding-right="16" data-sticky-position="bottom" data-bottom-space="0" data-dismissible="true" data-dismiss-expiry="0" class="wp-block-wpwing-sticky-block"><button type="button" class="wpwing-sticky-dismiss wpwing-sticky-dismiss--right" aria-label="Dismiss"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="2" fill="none"></path></svg></button><!-- wp:paragraph -->
<p><strong>Bottom block</strong> - dismiss me and reload the page.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:wpwing/sticky-block -->
<!-- wp:paragraph -->
<p>Keep scrolling and resize the browser. This page is intended for checking interactions between more than one sticky block on the same document.</p>
<!-- /wp:paragraph -->
<!-- wp:spacer {"height":"1100px"} -->
<div style="height:1100px" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->
EOF
)

floating_cta_content=$(cat <<'EOF'
<!-- wp:heading {"level":1} -->
<h1>Floating CTA Demo</h1>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p>Scroll down at least 30% of this page to reveal the Floating CTA preset, anchored to the bottom-right corner with a minimum sticky width applied.</p>
<!-- /wp:paragraph -->
<!-- wp:wpwing/sticky-block {"revealMode":"scroll","scrollTriggerType":"percent","scrollTriggerPercent":30,"stickyShadow":"md","stickyExtraClass":"wpwing-pattern-floating-cta","stickyPosition":"bottom","dismissible":true,"dismissExpiry":7,"stickyBorderRadius":8,"stickyMinWidth":240} -->
<div data-reveal-mode="scroll" data-scroll-trigger-type="percent" data-scroll-trigger-percent="30" data-top-space="0" data-check-for-admin="true" data-z-index="1" data-scroll-direction="always" data-sticky-shadow="md" data-sticky-extra-class="wpwing-pattern-floating-cta" data-sticky-position="bottom" data-bottom-space="0" data-dismissible="true" data-dismiss-expiry="7" data-sticky-border-radius="8" data-sticky-min-width="240" class="wp-block-wpwing-sticky-block"><button type="button" class="wpwing-sticky-dismiss wpwing-sticky-dismiss--right" aria-label="Dismiss"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="2" fill="none"></path></svg></button><!-- wp:buttons -->
<div class="wp-block-buttons"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button">Get Started</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:wpwing/sticky-block -->
EOF
)

for section in 1 2 3 4 5 6; do
	floating_cta_content="$floating_cta_content
<!-- wp:paragraph -->
<p>Filler section $section - keeps the page tall enough that a 30% scroll trigger is meaningful.</p>
<!-- /wp:paragraph -->"
done

cookie_notice_content=$(cat <<'EOF'
<!-- wp:heading {"level":1} -->
<h1>Cookie Notice Bar Demo</h1>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p>The Cookie Notice Bar preset appears immediately, anchored to the bottom of the viewport.</p>
<!-- /wp:paragraph -->
<!-- wp:wpwing/sticky-block {"stickyBackground":"#1e1e1e","stickyTextColor":"#ffffff","fullWidthWhenSticky":true,"stickyPosition":"bottom","dismissible":true,"dismissExpiry":30} -->
<div data-top-space="0" data-check-for-admin="true" data-z-index="1" data-scroll-direction="always" data-sticky-bg="#1e1e1e" data-sticky-text-color="#ffffff" data-full-width-when-sticky="true" data-sticky-position="bottom" data-bottom-space="0" data-dismissible="true" data-dismiss-expiry="30" class="wp-block-wpwing-sticky-block"><button type="button" class="wpwing-sticky-dismiss wpwing-sticky-dismiss--right" aria-label="Dismiss"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="2" fill="none"></path></svg></button><!-- wp:group {"layout":{"type":"flex","justifyContent":"space-between","flexWrap":"wrap"}} -->
<div class="wp-block-group"><!-- wp:paragraph -->
<p>We use cookies to improve your experience on this site. By continuing to browse, you agree to our use of cookies.</p>
<!-- /wp:paragraph -->

<!-- wp:buttons -->
<div class="wp-block-buttons"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button">Accept</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div>
<!-- /wp:wpwing/sticky-block -->
<!-- wp:paragraph -->
<p>The bar shows on load and stays dismissed for 30 days once closed.</p>
<!-- /wp:paragraph -->
EOF
)

for section in 1 2 3 4 5 6; do
	cookie_notice_content="$cookie_notice_content
<!-- wp:paragraph -->
<p>Filler section $section - the block's own trigger only fires once the page has scrolled past its natural position, so the page needs enough height to scroll.</p>
<!-- /wp:paragraph -->"
done

ensure_page "sticky-demo-article" "Sticky Demo - Long Article" "$article_content"
ensure_page "sticky-demo-sidebar" "Sticky Demo - Sidebar" "$sidebar_content"
ensure_page "sticky-demo-reveal" "Sticky Demo - Reveal Triggers" "$reveal_content"
ensure_page "sticky-demo-multiple" "Sticky Demo - Multiple Blocks" "$multiple_content"
ensure_page "sticky-demo-floating-cta" "Sticky Demo - Floating CTA" "$floating_cta_content"
ensure_page "sticky-demo-cookie-notice" "Sticky Demo - Cookie Notice Bar" "$cookie_notice_content"

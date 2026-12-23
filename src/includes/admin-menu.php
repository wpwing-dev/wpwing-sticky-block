<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'wpwing_sticky_block_add_admin_menu' ) ) {
	function wpwing_sticky_block_add_admin_menu(): void {
		$owns_parent = false;

		if ( '' === menu_page_url( 'wpwing', false ) ) {
			add_menu_page(
				__( 'WPWing', 'wpwing-sticky-block' ),
				__( 'WPWing', 'wpwing-sticky-block' ),
				'manage_options',
				'wpwing',
				'wpwing_sticky_block_render_settings_page',
				'dashicons-heart',
				58
			);
			$owns_parent = true;
		}

		add_submenu_page(
			'wpwing',
			__( 'Sticky Block', 'wpwing-sticky-block' ),
			__( 'Sticky Block', 'wpwing-sticky-block' ),
			'manage_options',
			'wpwing-sticky-block',
			'wpwing_sticky_block_render_settings_page'
		);

		if ( $owns_parent ) {
			remove_submenu_page( 'wpwing', 'wpwing' );
		}
	}
	add_action( 'admin_menu', 'wpwing_sticky_block_add_admin_menu' );
}

if ( ! function_exists( 'wpwing_sticky_block_render_rule_card' ) ) {
	function wpwing_sticky_block_render_rule_card( $index, array $rule ): void {
		$rule   = wp_parse_args( $rule, wpwing_sticky_block_default_rule() );
		$prefix = 'wpwing_sticky_block_global_rules[' . $index . ']';
		$presets = array(
			'#masthead'                   => __( 'Underscores / Storefront', 'wpwing-sticky-block' ),
			'header.site-header'          => __( 'Astra / GeneratePress / Kadence', 'wpwing-sticky-block' ),
			'.wp-block-template-part'     => __( 'Block Theme (FSE)', 'wpwing-sticky-block' ),
			'.site-header-primary-section' => __( 'Astra Primary Bar', 'wpwing-sticky-block' ),
			'#site-header'                => __( 'OceanWP / Hello / Classic', 'wpwing-sticky-block' ),
		);
		$scopes = array(
			'all'         => __( 'Entire Site', 'wpwing-sticky-block' ),
			'front_page'  => __( 'Front Page Only', 'wpwing-sticky-block' ),
			'posts'       => __( 'Single Posts', 'wpwing-sticky-block' ),
			'pages'       => __( 'Pages', 'wpwing-sticky-block' ),
			'woocommerce' => __( 'WooCommerce Pages', 'wpwing-sticky-block' ),
		);
		$shadows = array(
			'none' => __( 'None', 'wpwing-sticky-block' ),
			'sm'   => __( 'Small', 'wpwing-sticky-block' ),
			'md'   => __( 'Medium', 'wpwing-sticky-block' ),
			'lg'   => __( 'Large', 'wpwing-sticky-block' ),
		);
		$directions = array(
			'always' => __( 'Always sticky', 'wpwing-sticky-block' ),
			'up'     => __( 'Only when scrolling up', 'wpwing-sticky-block' ),
			'down'   => __( 'Only when scrolling down', 'wpwing-sticky-block' ),
		);
		?>
		<div class="wpwing-sticky-rule postbox">
			<div class="wpwing-sticky-rule__header">
				<label class="wpwing-sticky-rule__toggle">
					<input type="checkbox" name="<?php echo esc_attr( $prefix . '[enabled]' ); ?>" value="1" <?php checked( ! empty( $rule['enabled'] ) ); ?> />
					<strong><?php esc_html_e( 'Enabled', 'wpwing-sticky-block' ); ?></strong>
				</label>
				<input type="text" class="regular-text wpwing-sticky-rule__label" name="<?php echo esc_attr( $prefix . '[label]' ); ?>" value="<?php echo esc_attr( $rule['label'] ); ?>" placeholder="<?php esc_attr_e( 'Rule label (e.g. Site Header)', 'wpwing-sticky-block' ); ?>" />
				<button type="button" class="button-link button-link-delete wpwing-sticky-rule__remove"><?php esc_html_e( 'Remove', 'wpwing-sticky-block' ); ?></button>
			</div>
			<div class="wpwing-sticky-rule__body">
				<div class="wpwing-sticky-rule__row wpwing-sticky-rule__row--full">
					<label>
						<span><?php esc_html_e( 'CSS Selector', 'wpwing-sticky-block' ); ?></span>
						<input type="text" class="large-text code wpwing-sticky-rule__selector" name="<?php echo esc_attr( $prefix . '[selector]' ); ?>" value="<?php echo esc_attr( $rule['selector'] ); ?>" placeholder="#masthead" />
					</label>
					<div class="wpwing-sticky-rule__presets">
						<span class="description"><?php esc_html_e( 'Quick fill:', 'wpwing-sticky-block' ); ?></span>
						<?php foreach ( $presets as $selector => $hint ) : ?>
							<button type="button" class="button button-small wpwing-sticky-preset-btn" data-selector="<?php echo esc_attr( $selector ); ?>" title="<?php echo esc_attr( $hint ); ?>"><?php echo esc_html( $selector ); ?></button>
						<?php endforeach; ?>
					</div>
				</div>

				<div class="wpwing-sticky-rule__grid">
					<label>
						<span><?php esc_html_e( 'Display Scope', 'wpwing-sticky-block' ); ?></span>
						<select name="<?php echo esc_attr( $prefix . '[scope]' ); ?>">
							<?php foreach ( $scopes as $val => $text ) : ?>
								<option value="<?php echo esc_attr( $val ); ?>" <?php selected( $rule['scope'], $val ); ?>><?php echo esc_html( $text ); ?></option>
							<?php endforeach; ?>
						</select>
					</label>

					<label>
						<span><?php esc_html_e( 'Position', 'wpwing-sticky-block' ); ?></span>
						<select name="<?php echo esc_attr( $prefix . '[position]' ); ?>">
							<option value="top" <?php selected( $rule['position'], 'top' ); ?>><?php esc_html_e( 'Top', 'wpwing-sticky-block' ); ?></option>
							<option value="bottom" <?php selected( $rule['position'], 'bottom' ); ?>><?php esc_html_e( 'Bottom', 'wpwing-sticky-block' ); ?></option>
						</select>
					</label>

					<label>
						<span><?php esc_html_e( 'Offset (px)', 'wpwing-sticky-block' ); ?></span>
						<input type="number" class="small-text" min="0" max="2000" step="1" name="<?php echo esc_attr( $prefix . '[offset]' ); ?>" value="<?php echo esc_attr( (string) $rule['offset'] ); ?>" />
					</label>

					<label>
						<span><?php esc_html_e( 'Z-index', 'wpwing-sticky-block' ); ?></span>
						<input type="number" class="small-text" min="0" max="999999" step="1" name="<?php echo esc_attr( $prefix . '[z_index]' ); ?>" value="<?php echo esc_attr( (string) $rule['z_index'] ); ?>" />
					</label>

					<label>
						<span><?php esc_html_e( 'Scroll Direction', 'wpwing-sticky-block' ); ?></span>
						<select name="<?php echo esc_attr( $prefix . '[scroll_direction]' ); ?>">
							<?php foreach ( $directions as $val => $text ) : ?>
								<option value="<?php echo esc_attr( $val ); ?>" <?php selected( $rule['scroll_direction'], $val ); ?>><?php echo esc_html( $text ); ?></option>
							<?php endforeach; ?>
						</select>
					</label>

					<label>
						<span><?php esc_html_e( 'Sticky Background (Hex)', 'wpwing-sticky-block' ); ?></span>
						<input type="text" class="regular-text code" name="<?php echo esc_attr( $prefix . '[sticky_bg]' ); ?>" value="<?php echo esc_attr( $rule['sticky_bg'] ); ?>" placeholder="#ffffff" />
					</label>

					<label>
						<span><?php esc_html_e( 'Sticky Shadow', 'wpwing-sticky-block' ); ?></span>
						<select name="<?php echo esc_attr( $prefix . '[sticky_shadow]' ); ?>">
							<?php foreach ( $shadows as $val => $text ) : ?>
								<option value="<?php echo esc_attr( $val ); ?>" <?php selected( $rule['sticky_shadow'], $val ); ?>><?php echo esc_html( $text ); ?></option>
							<?php endforeach; ?>
						</select>
					</label>
				</div>

				<div class="wpwing-sticky-rule__checks">
					<label>
						<input type="checkbox" name="<?php echo esc_attr( $prefix . '[check_admin_bar]' ); ?>" value="1" <?php checked( ! empty( $rule['check_admin_bar'] ) ); ?> />
						<?php esc_html_e( 'Account for WP Admin Bar', 'wpwing-sticky-block' ); ?>
					</label>
					<label>
						<input type="checkbox" name="<?php echo esc_attr( $prefix . '[full_width]' ); ?>" value="1" <?php checked( ! empty( $rule['full_width'] ) ); ?> />
						<?php esc_html_e( 'Full width when sticky', 'wpwing-sticky-block' ); ?>
					</label>
					<label>
						<input type="checkbox" name="<?php echo esc_attr( $prefix . '[disable_mobile]' ); ?>" value="1" <?php checked( ! empty( $rule['disable_mobile'] ) ); ?> />
						<?php esc_html_e( 'Disable on mobile (< 768px)', 'wpwing-sticky-block' ); ?>
					</label>
					<label>
						<input type="checkbox" name="<?php echo esc_attr( $prefix . '[disable_desktop]' ); ?>" value="1" <?php checked( ! empty( $rule['disable_desktop'] ) ); ?> />
						<?php esc_html_e( 'Disable on desktop (> 1024px)', 'wpwing-sticky-block' ); ?>
					</label>
				</div>
			</div>
		</div>
		<?php
	}
}

if ( ! function_exists( 'wpwing_sticky_block_render_settings_page' ) ) {
	function wpwing_sticky_block_render_settings_page(): void {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}

		$rules = wpwing_sticky_block_get_global_rules();
		?>
		<div class="wrap wpwing-sticky-admin">
			<h1><?php esc_html_e( 'Sticky Header, Menu & Floating Bar Block - Global Sticky Rules', 'wpwing-sticky-block' ); ?></h1>
			<p class="description">
				<?php esc_html_e( 'Make any existing theme header, navigation menu, or element sticky sitewide across Classic Themes (Astra, GeneratePress, Storefront, Kadence), Page Builders (Elementor, Divi), Gutenberg, and Full Site Editing. Zero assets are loaded on pages where no enabled rule matches.', 'wpwing-sticky-block' ); ?>
			</p>

			<?php settings_errors( 'wpwing_sticky_block_global_rules' ); ?>

			<form method="post" action="options.php">
				<?php settings_fields( 'wpwing_sticky_block_settings' ); ?>

				<div id="wpwing-sticky-rules-list">
					<?php
					foreach ( $rules as $index => $rule ) {
						wpwing_sticky_block_render_rule_card( (int) $index, $rule );
					}
					?>
				</div>

				<p id="wpwing-sticky-empty-state" class="description" <?php echo empty( $rules ) ? '' : 'style="display:none;"'; ?>>
					<?php esc_html_e( 'No global sticky rules configured yet. Click "Add Sticky Rule" below to stick a theme header or navigation menu sitewide.', 'wpwing-sticky-block' ); ?>
				</p>

				<p>
					<button type="button" class="button button-secondary" id="wpwing-sticky-add-rule">+ <?php esc_html_e( 'Add Sticky Rule', 'wpwing-sticky-block' ); ?></button>
				</p>

				<?php submit_button( __( 'Save Sticky Rules', 'wpwing-sticky-block' ) ); ?>
			</form>

			<div class="postbox wpwing-sticky-shortcode-box">
				<div class="inside">
					<h2><?php esc_html_e( 'Classic Editor & Page Builder Shortcode', 'wpwing-sticky-block' ); ?></h2>
					<p><?php esc_html_e( 'Use the [wpwing_sticky] shortcode in the Classic Editor, Elementor, Divi, or any widget area. Frontend scripts load only on pages where the shortcode is used.', 'wpwing-sticky-block' ); ?></p>
					<p><strong><?php esc_html_e( 'Wrap any content:', 'wpwing-sticky-block' ); ?></strong><br />
					<code>[wpwing_sticky position="top" offset="0" z_index="100" full_width="true" sticky_bg="#ffffff" sticky_shadow="md"]Your sticky bar content[/wpwing_sticky]</code></p>
					<p><strong><?php esc_html_e( 'Stick an existing element by selector:', 'wpwing-sticky-block' ); ?></strong><br />
					<code>[wpwing_sticky selector="#masthead" z_index="999" full_width="true" sticky_shadow="sm"]</code></p>
				</div>
			</div>

			<template id="wpwing-sticky-rule-template">
				<?php wpwing_sticky_block_render_rule_card( '__INDEX__', wpwing_sticky_block_default_rule() ); ?>
			</template>
		</div>

		<style>
			.wpwing-sticky-admin { max-width: 980px; }
			.wpwing-sticky-rule { margin: 16px 0; }
			.wpwing-sticky-rule__header { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding: 10px 14px; border-bottom: 1px solid #dcdcde; background: #f6f7f7; }
			.wpwing-sticky-rule__label { flex: 1 1 240px; }
			.wpwing-sticky-rule__remove { margin-left: auto; }
			.wpwing-sticky-rule__body { padding: 14px; }
			.wpwing-sticky-rule__row--full { margin-bottom: 14px; }
			.wpwing-sticky-rule__row--full label > span,
			.wpwing-sticky-rule__grid label > span { display: block; font-weight: 600; margin-bottom: 4px; }
			.wpwing-sticky-rule__presets { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 6px; }
			.wpwing-sticky-rule__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 12px; margin-bottom: 14px; }
			.wpwing-sticky-rule__grid input[type="text"],
			.wpwing-sticky-rule__grid input[type="number"],
			.wpwing-sticky-rule__grid select { width: 100%; max-width: 100%; }
			.wpwing-sticky-rule__checks { display: flex; flex-wrap: wrap; gap: 16px; padding-top: 8px; border-top: 1px solid #f0f0f1; }
			.wpwing-sticky-shortcode-box { margin-top: 24px; }
		</style>
		<script>
		( function () {
			const list = document.getElementById( 'wpwing-sticky-rules-list' );
			const tpl = document.getElementById( 'wpwing-sticky-rule-template' );
			const addBtn = document.getElementById( 'wpwing-sticky-add-rule' );
			const emptyState = document.getElementById( 'wpwing-sticky-empty-state' );
			if ( ! list || ! tpl || ! addBtn ) {
				return;
			}
			let nextIndex = list.querySelectorAll( '.wpwing-sticky-rule' ).length;

			function syncEmptyState() {
				if ( emptyState ) {
					emptyState.style.display = list.querySelectorAll( '.wpwing-sticky-rule' ).length ? 'none' : '';
				}
			}

			addBtn.addEventListener( 'click', function () {
				const html = tpl.innerHTML.replace( /__INDEX__/g, String( nextIndex++ ) );
				const wrapper = document.createElement( 'div' );
				wrapper.innerHTML = html.trim();
				if ( wrapper.firstElementChild ) {
					list.appendChild( wrapper.firstElementChild );
					syncEmptyState();
				}
			} );

			list.addEventListener( 'click', function ( event ) {
				const presetBtn = event.target.closest( '.wpwing-sticky-preset-btn' );
				if ( presetBtn ) {
					const card = presetBtn.closest( '.wpwing-sticky-rule' );
					const input = card ? card.querySelector( '.wpwing-sticky-rule__selector' ) : null;
					if ( input ) {
						input.value = presetBtn.getAttribute( 'data-selector' ) || '';
						input.focus();
					}
					return;
				}
				const removeBtn = event.target.closest( '.wpwing-sticky-rule__remove' );
				if ( removeBtn ) {
					const card = removeBtn.closest( '.wpwing-sticky-rule' );
					if ( card ) {
						card.remove();
						syncEmptyState();
					}
				}
			} );
		} )();
		</script>
		<?php
	}
}

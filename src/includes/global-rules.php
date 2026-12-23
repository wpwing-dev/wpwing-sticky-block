<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'wpwing_sticky_block_enqueue_frontend_assets' ) ) {
	function wpwing_sticky_block_enqueue_frontend_assets(): void {
		if ( wp_style_is( 'wpwing-sticky-block-style', 'registered' ) ) {
			wp_enqueue_style( 'wpwing-sticky-block-style' );
		} else {
			$css_path = dirname( __DIR__ ) . '/assets/public/style-index.css';
			wp_enqueue_style(
				'wpwing-sticky-block-style',
				plugins_url( 'assets/public/style-index.css', dirname( __FILE__ ) ),
				array(),
				file_exists( $css_path ) ? (string) filemtime( $css_path ) : null
			);
		}

		if ( wp_script_is( 'wpwing-sticky-block-view-script', 'registered' ) ) {
			wp_enqueue_script( 'wpwing-sticky-block-view-script' );
		} else {
			$js_path = dirname( __DIR__ ) . '/assets/public/frontend.js';
			wp_enqueue_script(
				'wpwing-sticky-block-view-script',
				plugins_url( 'assets/public/frontend.js', dirname( __FILE__ ) ),
				array(),
				file_exists( $js_path ) ? (string) filemtime( $js_path ) : null,
				true
			);
		}
	}
}

if ( ! function_exists( 'wpwing_sticky_block_default_rule' ) ) {
	function wpwing_sticky_block_default_rule(): array {
		return array(
			'enabled'          => true,
			'label'            => '',
			'selector'         => '',
			'position'         => 'top',
			'offset'           => 0,
			'z_index'          => 100,
			'check_admin_bar'  => true,
			'full_width'       => false,
			'sticky_bg'        => '',
			'sticky_shadow'    => 'none',
			'disable_mobile'   => false,
			'disable_desktop'  => false,
			'scroll_direction' => 'always',
			'scope'            => 'all',
		);
	}
}

if ( ! function_exists( 'wpwing_sticky_block_sanitize_global_rules' ) ) {
	function wpwing_sticky_block_sanitize_global_rules( $input ): array {
		if ( ! is_array( $input ) ) {
			return array();
		}

		$allowed_positions   = array( 'top', 'bottom' );
		$allowed_shadows     = array( 'none', 'sm', 'md', 'lg' );
		$allowed_directions  = array( 'always', 'up', 'down' );
		$allowed_scopes      = array( 'all', 'front_page', 'posts', 'pages', 'woocommerce' );
		$sanitized           = array();

		foreach ( $input as $row ) {
			if ( ! is_array( $row ) ) {
				continue;
			}

			$label    = isset( $row['label'] ) ? sanitize_text_field( (string) $row['label'] ) : '';
			$selector = isset( $row['selector'] ) ? trim( sanitize_text_field( (string) $row['selector'] ) ) : '';

			if ( '' === $label && '' === $selector ) {
				continue;
			}

			$position         = isset( $row['position'] ) && in_array( $row['position'], $allowed_positions, true ) ? $row['position'] : 'top';
			$offset           = isset( $row['offset'] ) ? max( 0, min( 2000, (int) $row['offset'] ) ) : 0;
			$z_index          = isset( $row['z_index'] ) ? max( 0, min( 999999, (int) $row['z_index'] ) ) : 100;
			$sticky_bg_raw    = isset( $row['sticky_bg'] ) ? trim( (string) $row['sticky_bg'] ) : '';
			$sticky_bg        = '' !== $sticky_bg_raw ? (string) sanitize_hex_color( $sticky_bg_raw ) : '';
			$sticky_shadow    = isset( $row['sticky_shadow'] ) && in_array( $row['sticky_shadow'], $allowed_shadows, true ) ? $row['sticky_shadow'] : 'none';
			$scroll_direction = isset( $row['scroll_direction'] ) && in_array( $row['scroll_direction'], $allowed_directions, true ) ? $row['scroll_direction'] : 'always';
			$scope            = isset( $row['scope'] ) && in_array( $row['scope'], $allowed_scopes, true ) ? $row['scope'] : 'all';

			$sanitized[] = array(
				'enabled'          => ! empty( $row['enabled'] ),
				'label'            => $label,
				'selector'         => substr( $selector, 0, 255 ),
				'position'         => $position,
				'offset'           => $offset,
				'z_index'          => $z_index,
				'check_admin_bar'  => ! empty( $row['check_admin_bar'] ),
				'full_width'       => ! empty( $row['full_width'] ),
				'sticky_bg'        => $sticky_bg,
				'sticky_shadow'    => $sticky_shadow,
				'disable_mobile'   => ! empty( $row['disable_mobile'] ),
				'disable_desktop'  => ! empty( $row['disable_desktop'] ),
				'scroll_direction' => $scroll_direction,
				'scope'            => $scope,
			);
		}

		return array_values( $sanitized );
	}
}

if ( ! function_exists( 'wpwing_sticky_block_register_settings' ) ) {
	function wpwing_sticky_block_register_settings(): void {
		register_setting(
			'wpwing_sticky_block_settings',
			'wpwing_sticky_block_global_rules',
			array(
				'type'              => 'array',
				'sanitize_callback' => 'wpwing_sticky_block_sanitize_global_rules',
				'default'           => array(),
			)
		);
	}
	add_action( 'admin_init', 'wpwing_sticky_block_register_settings' );
}

if ( ! function_exists( 'wpwing_sticky_block_get_global_rules' ) ) {
	function wpwing_sticky_block_get_global_rules(): array {
		$rules = get_option( 'wpwing_sticky_block_global_rules', array() );
		return is_array( $rules ) ? $rules : array();
	}
}

if ( ! function_exists( 'wpwing_sticky_block_rule_matches_scope' ) ) {
	function wpwing_sticky_block_rule_matches_scope( string $scope ): bool {
		$matched = false;

		switch ( $scope ) {
			case 'all':
				$matched = true;
				break;
			case 'front_page':
				$matched = is_front_page();
				break;
			case 'posts':
				$matched = is_singular( 'post' );
				break;
			case 'pages':
				$matched = is_page();
				break;
			case 'woocommerce':
				$matched = ( function_exists( 'is_woocommerce' ) && is_woocommerce() )
					|| ( function_exists( 'is_cart' ) && is_cart() )
					|| ( function_exists( 'is_checkout' ) && is_checkout() )
					|| ( function_exists( 'is_account_page' ) && is_account_page() );
				break;
		}

		return (bool) apply_filters( 'wpwing_sticky_block_rule_matches_scope', $matched, $scope );
	}
}

if ( ! function_exists( 'wpwing_sticky_block_get_matching_global_rules' ) ) {
	function wpwing_sticky_block_get_matching_global_rules(): array {
		$rules = wpwing_sticky_block_get_global_rules();
		if ( empty( $rules ) ) {
			return array();
		}

		$matching = array();
		foreach ( $rules as $rule ) {
			if ( ! is_array( $rule ) || empty( $rule['enabled'] ) ) {
				continue;
			}
			$selector = isset( $rule['selector'] ) ? trim( (string) $rule['selector'] ) : '';
			if ( '' === $selector ) {
				continue;
			}
			$scope = isset( $rule['scope'] ) ? (string) $rule['scope'] : 'all';
			if ( wpwing_sticky_block_rule_matches_scope( $scope ) ) {
				$matching[] = $rule;
			}
		}

		return $matching;
	}
}

if ( ! function_exists( 'wpwing_sticky_block_render_marker_html' ) ) {
	function wpwing_sticky_block_render_marker_html( array $config, string $content = '' ): string {
		$position         = ( isset( $config['position'] ) && 'bottom' === $config['position'] ) ? 'bottom' : 'top';
		$offset           = isset( $config['offset'] ) ? max( 0, (int) $config['offset'] ) : 0;
		$z_index          = isset( $config['z_index'] ) ? max( 0, (int) $config['z_index'] ) : 100;
		$check_admin_bar  = isset( $config['check_admin_bar'] ) ? (bool) $config['check_admin_bar'] : true;
		$full_width       = ! empty( $config['full_width'] );
		$sticky_bg        = isset( $config['sticky_bg'] ) ? trim( (string) $config['sticky_bg'] ) : '';
		$sticky_shadow    = isset( $config['sticky_shadow'] ) ? (string) $config['sticky_shadow'] : 'none';
		$disable_mobile   = ! empty( $config['disable_mobile'] );
		$mobile_bp        = isset( $config['mobile_breakpoint'] ) ? max( 0, (int) $config['mobile_breakpoint'] ) : 768;
		$disable_desktop  = ! empty( $config['disable_desktop'] );
		$desktop_bp       = isset( $config['desktop_breakpoint'] ) ? max( 0, (int) $config['desktop_breakpoint'] ) : 1024;
		$scroll_direction = isset( $config['scroll_direction'] ) ? (string) $config['scroll_direction'] : 'always';
		$selector         = isset( $config['selector'] ) ? trim( (string) $config['selector'] ) : '';
		$stop_before      = isset( $config['stop_before'] ) ? trim( (string) $config['stop_before'] ) : '';
		$sticky_text      = isset( $config['sticky_text_color'] ) ? trim( (string) $config['sticky_text_color'] ) : '';
		$extra_class      = isset( $config['sticky_extra_class'] ) ? trim( (string) $config['sticky_extra_class'] ) : '';
		$aria_label       = isset( $config['aria_label'] ) ? trim( (string) $config['aria_label'] ) : '';

		$attrs = array(
			'class'                => 'wp-block-wpwing-sticky-block',
			'data-top-space'       => 'bottom' === $position ? '0' : (string) $offset,
			'data-check-for-admin' => $check_admin_bar ? 'true' : 'false',
			'data-z-index'         => (string) $z_index,
			'data-scroll-direction' => in_array( $scroll_direction, array( 'always', 'up', 'down' ), true ) ? $scroll_direction : 'always',
		);

		if ( 'bottom' === $position ) {
			$attrs['data-sticky-position'] = 'bottom';
			$attrs['data-bottom-space']    = (string) $offset;
		}
		if ( '' !== $selector ) {
			$attrs['data-selector-mode']   = 'true';
			$attrs['data-target-selector'] = $selector;
		}
		if ( $full_width ) {
			$attrs['data-full-width-when-sticky'] = 'true';
		}
		if ( '' !== $sticky_bg ) {
			$attrs['data-sticky-bg'] = $sticky_bg;
		}
		if ( in_array( $sticky_shadow, array( 'sm', 'md', 'lg' ), true ) ) {
			$attrs['data-sticky-shadow'] = $sticky_shadow;
		}
		if ( $disable_mobile ) {
			$attrs['data-disable-on-mobile'] = 'true';
			if ( 768 !== $mobile_bp ) {
				$attrs['data-mobile-breakpoint'] = (string) $mobile_bp;
			}
		}
		if ( $disable_desktop ) {
			$attrs['data-disable-on-desktop'] = 'true';
			if ( 1024 !== $desktop_bp ) {
				$attrs['data-desktop-breakpoint'] = (string) $desktop_bp;
			}
		}
		if ( '' !== $stop_before ) {
			$attrs['data-stop-before'] = $stop_before;
		}
		if ( '' !== $sticky_text ) {
			$attrs['data-sticky-text-color'] = $sticky_text;
		}
		if ( '' !== $extra_class ) {
			$attrs['data-sticky-extra-class'] = $extra_class;
		}
		if ( '' !== $aria_label ) {
			$attrs['aria-label'] = $aria_label;
		}

		$attr_html = '';
		foreach ( $attrs as $key => $value ) {
			$attr_html .= ' ' . esc_attr( $key ) . '="' . esc_attr( $value ) . '"';
		}

		return '<div' . $attr_html . '>' . $content . '</div>';
	}
}

if ( ! function_exists( 'wpwing_sticky_block_maybe_enqueue_global_rules' ) ) {
	function wpwing_sticky_block_maybe_enqueue_global_rules(): void {
		if ( is_admin() ) {
			return;
		}

		if ( ! empty( wpwing_sticky_block_get_matching_global_rules() ) ) {
			wpwing_sticky_block_enqueue_frontend_assets();
		}
	}
	add_action( 'wp_enqueue_scripts', 'wpwing_sticky_block_maybe_enqueue_global_rules', 20 );
}

if ( ! function_exists( 'wpwing_sticky_block_render_global_rules' ) ) {
	function wpwing_sticky_block_render_global_rules(): void {
		if ( is_admin() ) {
			return;
		}

		$rules = wpwing_sticky_block_get_matching_global_rules();
		if ( empty( $rules ) ) {
			return;
		}

		wpwing_sticky_block_enqueue_frontend_assets();

		foreach ( $rules as $rule ) {
			// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped inside wpwing_sticky_block_render_marker_html().
			echo wpwing_sticky_block_render_marker_html( $rule ) . "\n";
		}
	}
	add_action( 'wp_footer', 'wpwing_sticky_block_render_global_rules', 20 );
}

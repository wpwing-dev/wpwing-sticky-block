<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'wpwing_sticky_block_parse_bool' ) ) {
	function wpwing_sticky_block_parse_bool( $value ): bool {
		if ( is_bool( $value ) ) {
			return $value;
		}
		return in_array( strtolower( trim( (string) $value ) ), array( '1', 'true', 'yes', 'on' ), true );
	}
}

if ( ! function_exists( 'wpwing_sticky_block_shortcode' ) ) {
	function wpwing_sticky_block_shortcode( $atts = array(), $content = null ): string {
		$atts = shortcode_atts(
			array(
				'selector'           => '',
				'position'           => 'top',
				'offset'             => '0',
				'z_index'            => '100',
				'check_admin_bar'    => 'true',
				'full_width'         => 'false',
				'sticky_bg'          => '',
				'sticky_shadow'      => 'none',
				'disable_mobile'     => 'false',
				'mobile_breakpoint'  => '768',
				'disable_desktop'    => 'false',
				'desktop_breakpoint' => '1024',
				'scroll_direction'   => 'always',
				'stop_before'        => '',
				'sticky_text_color'  => '',
				'sticky_extra_class' => '',
				'aria_label'         => '',
			),
			is_array( $atts ) ? $atts : array(),
			'wpwing_sticky'
		);

		$selector = trim( sanitize_text_field( (string) $atts['selector'] ) );
		$inner    = ( '' === $selector && null !== $content ) ? do_shortcode( (string) $content ) : '';

		if ( '' === $selector && '' === trim( $inner ) ) {
			return '';
		}

		wpwing_sticky_block_enqueue_frontend_assets();

		$sticky_bg_raw   = trim( (string) $atts['sticky_bg'] );
		$sticky_text_raw = trim( (string) $atts['sticky_text_color'] );

		$config = array(
			'selector'           => substr( $selector, 0, 255 ),
			'position'           => 'bottom' === strtolower( (string) $atts['position'] ) ? 'bottom' : 'top',
			'offset'             => max( 0, min( 2000, (int) $atts['offset'] ) ),
			'z_index'            => max( 0, min( 999999, (int) $atts['z_index'] ) ),
			'check_admin_bar'    => wpwing_sticky_block_parse_bool( $atts['check_admin_bar'] ),
			'full_width'         => wpwing_sticky_block_parse_bool( $atts['full_width'] ),
			'sticky_bg'          => '' !== $sticky_bg_raw ? (string) sanitize_hex_color( $sticky_bg_raw ) : '',
			'sticky_shadow'      => in_array( $atts['sticky_shadow'], array( 'none', 'sm', 'md', 'lg' ), true ) ? $atts['sticky_shadow'] : 'none',
			'disable_mobile'     => wpwing_sticky_block_parse_bool( $atts['disable_mobile'] ),
			'mobile_breakpoint'  => max( 0, min( 4000, (int) $atts['mobile_breakpoint'] ) ),
			'disable_desktop'    => wpwing_sticky_block_parse_bool( $atts['disable_desktop'] ),
			'desktop_breakpoint' => max( 0, min( 4000, (int) $atts['desktop_breakpoint'] ) ),
			'scroll_direction'   => in_array( $atts['scroll_direction'], array( 'always', 'up', 'down' ), true ) ? $atts['scroll_direction'] : 'always',
			'stop_before'        => trim( sanitize_text_field( (string) $atts['stop_before'] ) ),
			'sticky_text_color'  => '' !== $sticky_text_raw ? (string) sanitize_hex_color( $sticky_text_raw ) : '',
			'sticky_extra_class' => trim( sanitize_text_field( (string) $atts['sticky_extra_class'] ) ),
			'aria_label'         => trim( sanitize_text_field( (string) $atts['aria_label'] ) ),
		);

		return wpwing_sticky_block_render_marker_html( $config, $inner );
	}
}

if ( ! function_exists( 'wpwing_sticky_block_register_shortcode' ) ) {
	function wpwing_sticky_block_register_shortcode(): void {
		add_shortcode( 'wpwing_sticky', 'wpwing_sticky_block_shortcode' );
	}
	add_action( 'init', 'wpwing_sticky_block_register_shortcode' );
}

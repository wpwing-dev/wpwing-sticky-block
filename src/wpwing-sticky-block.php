<?php

/**
 * Plugin Name:       Sticky Header, Menu & Floating Bar Block - WPWing
 * Description:       Sticky header, navigation menu, and floating bar for Classic themes, Page Builders, Gutenberg, and FSE - make any element stick as visitors scroll.
 * Version:           2.18.0
 * Requires at least: 5.8
 * Tested up to:      7.2
 * Requires PHP:      7.4
 * Author:            WPWing
 * Author URI:        https://wpwing.com/
 * License:           GPL-3.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain:       wpwing-sticky-block
 * Domain Path:       /languages
 *
 * @package           wpwing-sticky-block
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once __DIR__ . '/includes/global-rules.php';
require_once __DIR__ . '/includes/shortcode.php';
require_once __DIR__ . '/includes/admin-menu.php';

if ( ! function_exists( 'wpwing_sticky_block_init' ) ) {
	function wpwing_sticky_block_init(): void {
		register_block_type( __DIR__ . '/assets/public' );

		// Set installation timestamp if not already set.
		if ( ! get_option( 'wpwing_sticky_block_installed_at' ) ) {
			add_option( 'wpwing_sticky_block_installed_at', time() );
		}
	}
	add_action( 'init', 'wpwing_sticky_block_init' );
}

if ( ! function_exists( 'wpwing_sticky_block_activate' ) ) {
	function wpwing_sticky_block_activate(): void {
		if ( ! get_option( 'wpwing_sticky_block_installed_at' ) ) {
			add_option( 'wpwing_sticky_block_installed_at', time() );
		}
	}
	register_activation_hook( __FILE__, 'wpwing_sticky_block_activate' );
}

if ( ! function_exists( 'wpwing_sticky_block_should_show_review_prompt' ) ) {
	function wpwing_sticky_block_should_show_review_prompt(): bool {
		if ( ! current_user_can( 'manage_options' ) ) {
			return false;
		}

		if ( defined( 'WP_DEBUG' ) && WP_DEBUG && isset( $_GET['wpwing_review_test'] ) ) {
			return true;
		}

		if ( (bool) get_option( 'wpwing_sticky_block_review_dismissed', false ) ) {
			return false;
		}

		$installed_at = (int) get_option( 'wpwing_sticky_block_installed_at', 0 );
		if ( ! $installed_at ) {
			return false;
		}

		$days_active = ( time() - $installed_at ) / DAY_IN_SECONDS;
		$eligible    = ( $days_active >= 30 );

		return (bool) apply_filters( 'wpwing_sticky_block_show_review_prompt', $eligible );
	}
}

if ( ! function_exists( 'wpwing_sticky_block_enqueue_editor_assets' ) ) {
	function wpwing_sticky_block_enqueue_editor_assets(): void {
		$config = array(
			'showReviewPrompt' => wpwing_sticky_block_should_show_review_prompt(),
			'dismissEndpoint'  => rest_url( 'wpwing-sticky-block/v1/dismiss-review' ),
			'nonce'            => wp_create_nonce( 'wp_rest' ),
			'reviewUrl'        => 'https://wordpress.org/support/plugin/wpwing-sticky-block/reviews/#new-post',
		);

		wp_add_inline_script(
			'wpwing-sticky-block-editor-script',
			'window.wpwingStickyBlock = ' . wp_json_encode( $config ) . ';',
			'before'
		);
	}
	add_action( 'enqueue_block_editor_assets', 'wpwing_sticky_block_enqueue_editor_assets' );
}

if ( ! function_exists( 'wpwing_sticky_block_register_rest_routes' ) ) {
	function wpwing_sticky_block_register_rest_routes(): void {
		register_rest_route(
			'wpwing-sticky-block/v1',
			'/dismiss-review',
			array(
				'methods'             => 'POST',
				'callback'            => 'wpwing_sticky_block_rest_dismiss_review',
				'permission_callback' => function(): bool {
					return current_user_can( 'manage_options' );
				},
			)
		);

		if ( defined( 'WP_DEBUG' ) && WP_DEBUG ) {
			register_rest_route(
				'wpwing-sticky-block/v1',
				'/reset-review',
				array(
					'methods'             => 'POST',
					'callback'            => 'wpwing_sticky_block_rest_reset_review',
					'permission_callback' => function(): bool {
						return current_user_can( 'manage_options' );
					},
				)
			);
		}
	}
	add_action( 'rest_api_init', 'wpwing_sticky_block_register_rest_routes' );
}

if ( ! function_exists( 'wpwing_sticky_block_rest_dismiss_review' ) ) {
	function wpwing_sticky_block_rest_dismiss_review(): WP_REST_Response {
		update_option( 'wpwing_sticky_block_review_dismissed', 1 );
		return new WP_REST_Response( array( 'success' => true ), 200 );
	}
}

if ( ! function_exists( 'wpwing_sticky_block_rest_reset_review' ) ) {
	function wpwing_sticky_block_rest_reset_review(): WP_REST_Response {
		delete_option( 'wpwing_sticky_block_review_dismissed' );
		update_option( 'wpwing_sticky_block_installed_at', 1000000 );
		return new WP_REST_Response( array( 'success' => true ), 200 );
	}
}

if ( ! function_exists( 'wpwing_sticky_block_action_links' ) ) {
	function wpwing_sticky_block_action_links( array $links ): array {
		$custom_links = array(
			'<a href="' . esc_url( admin_url( 'admin.php?page=wpwing-sticky-block' ) ) . '">'
				. esc_html__( 'Settings', 'wpwing-sticky-block' )
				. '</a>',
			'<a href="https://playground.wordpress.net/?plugin=wpwing-sticky-block" target="_blank" rel="noopener noreferrer">'
				. esc_html__( 'Live Demo', 'wpwing-sticky-block' )
				. '</a>',
			'<a href="' . esc_url( plugins_url( 'docs/index.html', __FILE__ ) ) . '" target="_blank" rel="noopener noreferrer">'
				. esc_html__( 'Documentation', 'wpwing-sticky-block' )
				. '</a>',
			'<a href="https://wordpress.org/support/plugin/wpwing-sticky-block/" target="_blank" rel="noopener noreferrer">'
				. esc_html__( 'Support', 'wpwing-sticky-block' )
				. '</a>',
		);
		return array_merge( $custom_links, $links );
	}
	add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'wpwing_sticky_block_action_links' );
}

if ( ! function_exists( 'wpwing_sticky_block_row_meta' ) ) {
	function wpwing_sticky_block_row_meta( array $links, string $file ): array {
		if ( plugin_basename( __FILE__ ) === $file ) {
			$links[] = '<a href="' . esc_url( 'https://wpwing.com/docs/sticky-block/' ) . '" target="_blank" rel="noopener noreferrer">'
				. esc_html__( 'User Manual', 'wpwing-sticky-block' )
				. '</a>';
			$links[] = '<a href="' . esc_url( 'https://wpwing.com/docs/sticky-block/developer/' ) . '" target="_blank" rel="noopener noreferrer">'
				. esc_html__( 'Developer Docs', 'wpwing-sticky-block' )
				. '</a>';
			$links[] = '<a href="' . esc_url( 'https://wordpress.org/support/plugin/wpwing-sticky-block/' ) . '" target="_blank" rel="noopener noreferrer">'
				. esc_html__( 'Support Forum', 'wpwing-sticky-block' )
				. '</a>';
		}
		return $links;
	}
	add_filter( 'plugin_row_meta', 'wpwing_sticky_block_row_meta', 10, 2 );
}

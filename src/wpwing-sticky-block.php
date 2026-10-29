<?php

/**
 * Plugin Name:       Sticky Header & Floating Bar Block by WPWing
 * Description:       Sticky header, floating bar and cookie notice block for Gutenberg — make any content follow your visitors as they scroll.
 * Version:           2.14.0
 * Requires at least: 5.8
 * Tested up to:      7.1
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

if ( ! function_exists( 'wpwing_sticky_block_init' ) ) {
	function wpwing_sticky_block_init(): void {
		register_block_type( __DIR__ . '/assets/public' );
	}
	add_action( 'init', 'wpwing_sticky_block_init' );
}

if ( ! function_exists( 'wpwing_sticky_block_action_links' ) ) {
	function wpwing_sticky_block_action_links( array $links ): array {
		$demo_link = '<a href="https://playground.wordpress.net/?plugin=wpwing-sticky-block" target="_blank" rel="noopener noreferrer">'
			. esc_html__( 'Live Demo', 'wpwing-sticky-block' )
			. '</a>';
		array_unshift( $links, $demo_link );
		return $links;
	}
	add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'wpwing_sticky_block_action_links' );
}

if ( ! function_exists( 'wpwing_sticky_block_row_meta' ) ) {
	function wpwing_sticky_block_row_meta( array $links, string $file ): array {
		if ( plugin_basename( __FILE__ ) === $file ) {
			$links[] = '<a href="' . esc_url( plugins_url( 'docs/index.html', __FILE__ ) ) . '" target="_blank">'
				. esc_html__( 'Documentation', 'wpwing-sticky-block' )
				. '</a>';
		}
		return $links;
	}
	add_filter( 'plugin_row_meta', 'wpwing_sticky_block_row_meta', 10, 2 );
}

<?php

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

delete_option( 'wpwing_sticky_block_installed_at' );
delete_option( 'wpwing_sticky_block_review_dismissed' );
delete_option( 'wpwing_sticky_block_global_rules' );

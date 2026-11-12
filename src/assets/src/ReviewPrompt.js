import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { Button } from '@wordpress/components';

let globalDismissed = false;

export default function ReviewPrompt() {
	const config =
		typeof window !== 'undefined' && window.wpwingStickyBlock
			? window.wpwingStickyBlock
			: null;

	const [ isDismissed, setIsDismissed ] = useState(
		globalDismissed || ! ( config && config.showReviewPrompt )
	);

	if ( isDismissed || ! config || ! config.showReviewPrompt ) {
		return null;
	}

	const handleDismiss = () => {
		globalDismissed = true;
		setIsDismissed( true );
		if ( window.wpwingStickyBlock ) {
			window.wpwingStickyBlock.showReviewPrompt = false;
		}

		if ( config.dismissEndpoint ) {
			const headers = config.nonce ? { 'X-WP-Nonce': config.nonce } : {};
			if ( window.wp && window.wp.apiFetch ) {
				window.wp
					.apiFetch( {
						url: config.dismissEndpoint,
						method: 'POST',
						headers,
					} )
					.catch( () => {} );
			} else if ( typeof fetch !== 'undefined' ) {
				fetch( config.dismissEndpoint, {
					method: 'POST',
					headers,
				} ).catch( () => {} );
			}
		}
	};

	const handleReviewClick = () => {
		handleDismiss();
	};

	return (
		<div className="wpwing-sticky-review-prompt">
			<div className="wpwing-sticky-review-prompt__header">
				<span
					className="wpwing-sticky-review-prompt__stars"
					aria-hidden="true"
				>
					★★★★★
				</span>
				<strong className="wpwing-sticky-review-prompt__title">
					{ __( 'Enjoying Sticky Block?', 'wpwing-sticky-block' ) }
				</strong>
			</div>
			<p className="wpwing-sticky-review-prompt__message">
				{ __(
					'You have been using Sticky Block for over 30 days! If it has been helpful, please consider leaving a 5-star review on WordPress.org — it helps others find us and keeps development active.',
					'wpwing-sticky-block'
				) }
			</p>
			<div className="wpwing-sticky-review-prompt__actions">
				<Button
					variant="primary"
					href={ config.reviewUrl }
					target="_blank"
					rel="noopener noreferrer"
					onClick={ handleReviewClick }
					className="wpwing-sticky-review-prompt__btn-review"
				>
					{ __( 'Leave a Review', 'wpwing-sticky-block' ) }
				</Button>
				<Button
					variant="tertiary"
					onClick={ handleDismiss }
					className="wpwing-sticky-review-prompt__btn-dismiss"
				>
					{ __( 'Dismiss', 'wpwing-sticky-block' ) }
				</Button>
			</div>
		</div>
	);
}

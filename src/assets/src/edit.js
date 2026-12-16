import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import {
	BlockControls,
	InspectorControls,
	useBlockProps,
	InnerBlocks,
} from '@wordpress/block-editor';
import {
	BaseControl,
	BoxControl,
	Notice,
	Panel,
	PanelBody,
	PanelRow,
	TextControl,
	ToggleControl,
	ToolbarButton,
	ToolbarGroup,
	RangeControl,
	SelectControl,
	ColorPalette,
} from '@wordpress/components';

import './editor.scss';
import ReviewPrompt from './ReviewPrompt';

const SHADOWS = {
	sm: '0 1px 3px rgba(0,0,0,.12), 0 1px 2px rgba(0,0,0,.08)',
	md: '0 4px 6px rgba(0,0,0,.12), 0 2px 4px rgba(0,0,0,.08)',
	lg: '0 10px 15px rgba(0,0,0,.12), 0 4px 6px rgba(0,0,0,.08)',
};

function validateSelector( selector ) {
	const trimmed = ( selector || '' ).trim();
	if ( ! trimmed ) {
		return 'empty';
	}
	try {
		document.createDocumentFragment().querySelector( trimmed );
		return 'valid';
	} catch {
		return 'invalid';
	}
}

export default function Edit( { attributes, setAttributes } ) {
	const {
		revealMode,
		revealDelay,
		scrollTriggerType,
		scrollTriggerPercent,
		stickyMode,
		topSpace,
		checkForAdmin,
		zIndex,
		scrollDirection,
		stopBefore,
		disableOnMobile,
		mobileBreakpoint,
		ariaLabel,
		stickyBackground,
		stickyShadow,
		stickyScale,
		stickyPaddingTop,
		stickyTextColor,
		fullWidthWhenSticky,
		stickyTransition,
		stickyTransitionDuration,
		stickyTransitionEasing,
		stickyPaddingBottom,
		stickyPaddingLeft,
		stickyPaddingRight,
		stickyBorderStyle,
		stickyBorderWidth,
		stickyBorderColor,
		stickyExtraClass,
		stickyPosition,
		bottomSpace,
		disableOnDesktop,
		desktopBreakpoint,
		dismissible,
		dismissExpiry,
		dismissButtonPosition,
		dismissButtonSize,
		dismissButtonColor,
		dismissButtonBackground,
		scrollTriggerOffset,
		stickyOpacity,
		stickyBorderRadius,
		stickyMinWidth,
		stickyMaxWidth,
		selectorMode,
		targetSelector,
	} = attributes;

	const [ previewSticky, setPreviewSticky ] = useState( false );

	const trimmedSelector = ( targetSelector || '' ).trim();
	const selectorStatus = selectorMode
		? validateSelector( targetSelector )
		: 'valid';

	// Viewport-only controls are hidden in container mode.
	const isContainerMode = stickyMode === 'container';

	const previewStyle =
		! selectorMode && previewSticky
			? {
					backgroundColor: stickyBackground || undefined,
					color: stickyTextColor || undefined,
					boxShadow: SHADOWS[ stickyShadow ] || undefined,
					paddingTop: stickyPaddingTop
						? `${ stickyPaddingTop }px`
						: undefined,
					paddingBottom: stickyPaddingBottom
						? `${ stickyPaddingBottom }px`
						: undefined,
					paddingLeft: stickyPaddingLeft
						? `${ stickyPaddingLeft }px`
						: undefined,
					paddingRight: stickyPaddingRight
						? `${ stickyPaddingRight }px`
						: undefined,
					borderStyle:
						stickyBorderStyle !== 'none'
							? stickyBorderStyle
							: undefined,
					borderWidth:
						stickyBorderStyle !== 'none'
							? `${ stickyBorderWidth }px`
							: undefined,
					borderColor:
						stickyBorderStyle !== 'none' && stickyBorderColor
							? stickyBorderColor
							: undefined,
					borderRadius: stickyBorderRadius
						? `${ stickyBorderRadius }px`
						: undefined,
					minWidth: stickyMinWidth
						? `${ stickyMinWidth }px`
						: undefined,
					maxWidth: stickyMaxWidth
						? `${ stickyMaxWidth }px`
						: undefined,
					opacity:
						stickyOpacity !== 100 ? stickyOpacity / 100 : undefined,
					transform:
						stickyScale !== 100
							? `scale(${ stickyScale / 100 })`
							: undefined,
			  }
			: {};

	const blockProps = useBlockProps( { style: previewStyle } );

	// CSS vars consumed by .wpwing-sticky-dismiss; only set when non-default.
	const dismissStyle = {};
	if ( dismissButtonSize !== 24 ) {
		dismissStyle[ '--dismiss-size' ] = `${ dismissButtonSize }px`;
	}
	if ( dismissButtonColor ) {
		dismissStyle[ '--dismiss-color' ] = dismissButtonColor;
	}
	if ( dismissButtonBackground ) {
		dismissStyle[ '--dismiss-bg' ] = dismissButtonBackground;
	}

	return (
		<div { ...blockProps }>
			{ ! selectorMode && (
				<BlockControls>
					<ToolbarGroup>
						<ToolbarButton
							icon="visibility"
							label={ __(
								'Preview sticky styles',
								'wpwing-sticky-block'
							) }
							isPressed={ previewSticky }
							onClick={ () =>
								setPreviewSticky( ! previewSticky )
							}
						/>
					</ToolbarGroup>
				</BlockControls>
			) }
			<InspectorControls>
				<ReviewPrompt />
				<Panel>
					<PanelBody
						title={ __( 'Sticky Options', 'wpwing-sticky-block' ) }
					>
						<PanelRow>
							<ToggleControl
								label={ __(
									'Stick an existing element (Selector Mode)',
									'wpwing-sticky-block'
								) }
								help={ __(
									'Apply sticky behavior to an existing element on the page (such as a theme header) using a CSS selector instead of wrapping inner blocks.',
									'wpwing-sticky-block'
								) }
								checked={ selectorMode }
								onChange={ () =>
									setAttributes( {
										selectorMode: ! selectorMode,
									} )
								}
							/>
						</PanelRow>
						{ selectorMode && (
							<>
								<PanelRow>
									<TextControl
										label={ __(
											'Target CSS selector',
											'wpwing-sticky-block'
										) }
										value={ targetSelector }
										placeholder="header.site-header"
										onChange={ ( value ) =>
											setAttributes( {
												targetSelector: value,
											} )
										}
										help={ __(
											'Examples: header.site-header, #masthead, .site-navigation. If nothing matches on the frontend, the block does nothing safely.',
											'wpwing-sticky-block'
										) }
									/>
								</PanelRow>
								{ selectorStatus === 'empty' && (
									<div className="wpwing-sticky-selector-notice">
										<Notice
											status="warning"
											isDismissible={ false }
										>
											{ __(
												'Enter a CSS selector (for example, header.site-header or #masthead). Without a selector, this block has no effect on the frontend.',
												'wpwing-sticky-block'
											) }
										</Notice>
									</div>
								) }
								{ selectorStatus === 'invalid' && (
									<div className="wpwing-sticky-selector-notice">
										<Notice
											status="error"
											isDismissible={ false }
										>
											{ __(
												'Invalid CSS selector syntax. Check for typos or unmatched brackets - invalid selectors are ignored on the frontend.',
												'wpwing-sticky-block'
											) }
										</Notice>
									</div>
								) }
							</>
						) }
						<PanelRow>
							<SelectControl
								label={ __(
									'Sticky mode',
									'wpwing-sticky-block'
								) }
								value={ stickyMode }
								options={ [
									{
										label: __(
											'Whole page (viewport)',
											'wpwing-sticky-block'
										),
										value: 'viewport',
									},
									{
										label: __(
											'Within parent container',
											'wpwing-sticky-block'
										),
										value: 'container',
									},
								] }
								onChange={ ( value ) =>
									setAttributes( { stickyMode: value } )
								}
								help={ __(
									'"Whole page" keeps the block on screen for the rest of the page. "Within parent container" keeps it sticky only while its parent container is in view, then lets it scroll away - ideal for sticky sidebars next to long content. The parent must be taller than the block.',
									'wpwing-sticky-block'
								) }
							/>
						</PanelRow>
						<PanelRow>
							<SelectControl
								label={ __(
									'Sticky position',
									'wpwing-sticky-block'
								) }
								value={ stickyPosition }
								options={ [
									{
										label: __(
											'Top',
											'wpwing-sticky-block'
										),
										value: 'top',
									},
									{
										label: __(
											'Bottom',
											'wpwing-sticky-block'
										),
										value: 'bottom',
									},
								] }
								onChange={ ( value ) =>
									setAttributes( { stickyPosition: value } )
								}
								help={ __(
									'Stick the block to the top or bottom of the viewport.',
									'wpwing-sticky-block'
								) }
							/>
						</PanelRow>
						{ stickyPosition === 'top' && (
							<PanelRow>
								<RangeControl
									label={ __(
										'Space from top (px)',
										'wpwing-sticky-block'
									) }
									value={ topSpace }
									min={ 0 }
									max={ 300 }
									onChange={ ( value ) =>
										setAttributes( {
											topSpace: value ?? 0,
										} )
									}
									help={ __(
										'Gap between the top of the viewport and the sticky block.',
										'wpwing-sticky-block'
									) }
								/>
							</PanelRow>
						) }
						{ stickyPosition === 'bottom' && (
							<PanelRow>
								<RangeControl
									label={ __(
										'Space from bottom (px)',
										'wpwing-sticky-block'
									) }
									value={ bottomSpace }
									min={ 0 }
									max={ 300 }
									onChange={ ( value ) =>
										setAttributes( {
											bottomSpace: value ?? 0,
										} )
									}
									help={ __(
										'Gap between the bottom of the viewport and the sticky block.',
										'wpwing-sticky-block'
									) }
								/>
							</PanelRow>
						) }
						{ stickyPosition === 'top' && (
							<PanelRow>
								<ToggleControl
									label={ __(
										'Account for admin toolbar',
										'wpwing-sticky-block'
									) }
									help={ __(
										'Shifts the block down by the admin bar height for logged-in users.',
										'wpwing-sticky-block'
									) }
									checked={ checkForAdmin }
									onChange={ () =>
										setAttributes( {
											checkForAdmin: ! checkForAdmin,
										} )
									}
								/>
							</PanelRow>
						) }
						<PanelRow>
							<RangeControl
								label={ __( 'Z-index', 'wpwing-sticky-block' ) }
								value={ zIndex }
								min={ -100 }
								max={ 1000 }
								onChange={ ( value ) =>
									setAttributes( { zIndex: value } )
								}
								help={ __(
									'Stack order when the block is sticky.',
									'wpwing-sticky-block'
								) }
							/>
						</PanelRow>
					</PanelBody>

					<PanelBody
						title={ __( 'Behavior', 'wpwing-sticky-block' ) }
						initialOpen={ false }
					>
						{ isContainerMode && (
							<p className="components-base-control__help">
								{ __(
									"Reveal, scroll direction, and stop-before options apply to whole-page mode only - in container mode the parent's edges already control when the block sticks and releases.",
									'wpwing-sticky-block'
								) }
							</p>
						) }
						{ ! isContainerMode && (
							<>
								<PanelRow>
									<SelectControl
										label={ __(
											'Reveal',
											'wpwing-sticky-block'
										) }
										value={ revealMode }
										options={ [
											{
												label: __(
													'Immediately',
													'wpwing-sticky-block'
												),
												value: 'immediate',
											},
											{
												label: __(
													'After scrolling',
													'wpwing-sticky-block'
												),
												value: 'scroll',
											},
											{
												label: __(
													'After time delay',
													'wpwing-sticky-block'
												),
												value: 'delay',
											},
										] }
										onChange={ ( value ) =>
											setAttributes( {
												revealMode: value,
												hideBeforeSticky:
													value === 'scroll',
											} )
										}
										help={ __(
											'Choose when the block becomes visible and sticky.',
											'wpwing-sticky-block'
										) }
									/>
								</PanelRow>
								{ revealMode === 'delay' && (
									<PanelRow>
										<RangeControl
											label={ __(
												'Delay (seconds)',
												'wpwing-sticky-block'
											) }
											value={ revealDelay }
											min={ 1 }
											max={ 60 }
											onChange={ ( value ) =>
												setAttributes( {
													revealDelay: value ?? 1,
												} )
											}
											help={ __(
												'Reveal the block after this many seconds.',
												'wpwing-sticky-block'
											) }
										/>
									</PanelRow>
								) }
								{ revealMode === 'scroll' && (
									<PanelRow>
										<SelectControl
											label={ __(
												'Trigger unit',
												'wpwing-sticky-block'
											) }
											value={ scrollTriggerType }
											options={ [
												{
													label: __(
														'Pixels',
														'wpwing-sticky-block'
													),
													value: 'pixels',
												},
												{
													label: __(
														'Percentage of page',
														'wpwing-sticky-block'
													),
													value: 'percent',
												},
											] }
											onChange={ ( value ) =>
												setAttributes( {
													scrollTriggerType: value,
												} )
											}
										/>
									</PanelRow>
								) }
								{ revealMode === 'scroll' &&
								scrollTriggerType === 'percent' ? (
									<PanelRow>
										<RangeControl
											label={ __(
												'Scroll trigger (%)',
												'wpwing-sticky-block'
											) }
											value={ scrollTriggerPercent }
											min={ 1 }
											max={ 100 }
											onChange={ ( value ) =>
												setAttributes( {
													scrollTriggerPercent:
														value ?? 1,
												} )
											}
											help={ __(
												'Reveal after this percentage of the page has been scrolled.',
												'wpwing-sticky-block'
											) }
										/>
									</PanelRow>
								) : (
									revealMode === 'scroll' && (
										<PanelRow>
											<RangeControl
												label={ __(
													'Scroll trigger offset (px)',
													'wpwing-sticky-block'
												) }
												value={ scrollTriggerOffset }
												min={ 0 }
												max={ 2000 }
												onChange={ ( value ) =>
													setAttributes( {
														scrollTriggerOffset:
															value ?? 0,
													} )
												}
												help={ __(
													'Stick only after the visitor has scrolled at least this many pixels. 0 = stick as soon as the block reaches the viewport edge.',
													'wpwing-sticky-block'
												) }
											/>
										</PanelRow>
									)
								) }
								<PanelRow>
									<SelectControl
										label={ __(
											'Stick when',
											'wpwing-sticky-block'
										) }
										value={ scrollDirection }
										options={ [
											{
												label: __(
													'Always',
													'wpwing-sticky-block'
												),
												value: 'always',
											},
											{
												label: __(
													'Only while scrolling up',
													'wpwing-sticky-block'
												),
												value: 'up-only',
											},
										] }
										onChange={ ( value ) =>
											setAttributes( {
												scrollDirection: value,
											} )
										}
										help={ __(
											'"Only while scrolling up" hides the block when scrolling down and reveals it on scroll up — a common pattern for sticky headers.',
											'wpwing-sticky-block'
										) }
									/>
								</PanelRow>
								<PanelRow>
									<TextControl
										label={ __(
											'Stop before element (CSS selector)',
											'wpwing-sticky-block'
										) }
										value={ stopBefore }
										placeholder="#footer"
										onChange={ ( value ) =>
											setAttributes( {
												stopBefore: value,
											} )
										}
										help={ __(
											'Un-sticks the block when it reaches this element. E.g. #footer',
											'wpwing-sticky-block'
										) }
									/>
								</PanelRow>
							</>
						) }
						<PanelRow>
							<ToggleControl
								label={ __(
									'Show a dismiss (×) button',
									'wpwing-sticky-block'
								) }
								checked={ dismissible }
								onChange={ () =>
									setAttributes( {
										dismissible: ! dismissible,
									} )
								}
								help={ __(
									'Adds a close button so visitors can dismiss the block. Ideal for cookie bars and floating CTAs.',
									'wpwing-sticky-block'
								) }
							/>
						</PanelRow>
						{ dismissible && (
							<>
								<PanelRow>
									<RangeControl
										label={ __(
											'Remember dismissal for (days)',
											'wpwing-sticky-block'
										) }
										value={ dismissExpiry }
										min={ 0 }
										max={ 365 }
										onChange={ ( value ) =>
											setAttributes( {
												dismissExpiry: value ?? 0,
											} )
										}
										help={ __(
											'How long to keep the block hidden after a visitor dismisses it. 0 = until the page is reloaded.',
											'wpwing-sticky-block'
										) }
									/>
								</PanelRow>
								<PanelRow>
									<SelectControl
										label={ __(
											'Dismiss button position',
											'wpwing-sticky-block'
										) }
										value={ dismissButtonPosition }
										options={ [
											{
												label: __(
													'Right',
													'wpwing-sticky-block'
												),
												value: 'right',
											},
											{
												label: __(
													'Left',
													'wpwing-sticky-block'
												),
												value: 'left',
											},
										] }
										onChange={ ( value ) =>
											setAttributes( {
												dismissButtonPosition: value,
											} )
										}
									/>
								</PanelRow>
								<PanelRow>
									<RangeControl
										label={ __(
											'Dismiss button size (px)',
											'wpwing-sticky-block'
										) }
										value={ dismissButtonSize }
										min={ 24 }
										max={ 48 }
										onChange={ ( value ) =>
											setAttributes( {
												dismissButtonSize: value ?? 24,
											} )
										}
										help={ __(
											'Diameter of the close button. The × icon scales with it.',
											'wpwing-sticky-block'
										) }
									/>
								</PanelRow>
								<BaseControl>
									<BaseControl.VisualLabel>
										{ __(
											'Dismiss icon color',
											'wpwing-sticky-block'
										) }
									</BaseControl.VisualLabel>
									<ColorPalette
										value={ dismissButtonColor }
										onChange={ ( value ) =>
											setAttributes( {
												dismissButtonColor: value ?? '',
											} )
										}
									/>
								</BaseControl>
								<BaseControl>
									<BaseControl.VisualLabel>
										{ __(
											'Dismiss button background',
											'wpwing-sticky-block'
										) }
									</BaseControl.VisualLabel>
									<ColorPalette
										value={ dismissButtonBackground }
										onChange={ ( value ) =>
											setAttributes( {
												dismissButtonBackground:
													value ?? '',
											} )
										}
									/>
								</BaseControl>
							</>
						) }
					</PanelBody>

					<PanelBody
						title={ __( 'Responsive', 'wpwing-sticky-block' ) }
						initialOpen={ false }
					>
						<PanelRow>
							<ToggleControl
								label={ __(
									'Disable sticky on mobile',
									'wpwing-sticky-block'
								) }
								checked={ disableOnMobile }
								onChange={ () =>
									setAttributes( {
										disableOnMobile: ! disableOnMobile,
									} )
								}
							/>
						</PanelRow>
						{ disableOnMobile && (
							<PanelRow>
								<RangeControl
									label={ __(
										'Mobile breakpoint (px)',
										'wpwing-sticky-block'
									) }
									value={ mobileBreakpoint }
									min={ 320 }
									max={ 1200 }
									onChange={ ( value ) =>
										setAttributes( {
											mobileBreakpoint: value,
										} )
									}
									help={ __(
										'Sticky is disabled when the viewport is narrower than this value.',
										'wpwing-sticky-block'
									) }
								/>
							</PanelRow>
						) }
						<PanelRow>
							<ToggleControl
								label={ __(
									'Disable sticky on desktop',
									'wpwing-sticky-block'
								) }
								checked={ disableOnDesktop }
								onChange={ () =>
									setAttributes( {
										disableOnDesktop: ! disableOnDesktop,
									} )
								}
							/>
						</PanelRow>
						{ disableOnDesktop && (
							<PanelRow>
								<RangeControl
									label={ __(
										'Desktop breakpoint (px)',
										'wpwing-sticky-block'
									) }
									value={ desktopBreakpoint }
									min={ 600 }
									max={ 1920 }
									onChange={ ( value ) =>
										setAttributes( {
											desktopBreakpoint: value,
										} )
									}
									help={ __(
										'Sticky is disabled when the viewport is wider than this value.',
										'wpwing-sticky-block'
									) }
								/>
							</PanelRow>
						) }
					</PanelBody>

					<PanelBody
						title={ __(
							'Sticky State Styles',
							'wpwing-sticky-block'
						) }
						initialOpen={ true }
					>
						{ ! selectorMode && (
							<>
								<PanelRow>
									<ToggleControl
										label={ __(
											'Preview sticky styles in editor',
											'wpwing-sticky-block'
										) }
										help={ __(
											'Apply sticky-state colours, shadow, and padding to the block canvas so you can see how it will look when stuck.',
											'wpwing-sticky-block'
										) }
										checked={ previewSticky }
										onChange={ () =>
											setPreviewSticky( ! previewSticky )
										}
									/>
								</PanelRow>

								<hr
									style={ {
										margin: '8px 0 16px',
										borderColor: 'rgba(0,0,0,.1)',
										borderStyle: 'solid',
									} }
								/>
							</>
						) }

						<BaseControl>
							<BaseControl.VisualLabel>
								{ __(
									'Background color when sticky',
									'wpwing-sticky-block'
								) }
							</BaseControl.VisualLabel>
							<ColorPalette
								value={ stickyBackground }
								onChange={ ( value ) =>
									setAttributes( {
										stickyBackground: value ?? '',
									} )
								}
							/>
						</BaseControl>

						<BaseControl>
							<BaseControl.VisualLabel>
								{ __(
									'Text color when sticky',
									'wpwing-sticky-block'
								) }
							</BaseControl.VisualLabel>
							<ColorPalette
								value={ stickyTextColor }
								onChange={ ( value ) =>
									setAttributes( {
										stickyTextColor: value ?? '',
									} )
								}
							/>
						</BaseControl>

						<PanelRow>
							<RangeControl
								label={ __(
									'Opacity when sticky (%)',
									'wpwing-sticky-block'
								) }
								value={ stickyOpacity }
								min={ 10 }
								max={ 100 }
								onChange={ ( value ) =>
									setAttributes( {
										stickyOpacity: value ?? 100,
									} )
								}
								help={ __(
									'Makes the block semi-transparent while it is sticky. 100 = fully opaque.',
									'wpwing-sticky-block'
								) }
							/>
						</PanelRow>
						<PanelRow>
							<SelectControl
								label={ __(
									'Shadow when sticky',
									'wpwing-sticky-block'
								) }
								value={ stickyShadow }
								options={ [
									{
										label: __(
											'None',
											'wpwing-sticky-block'
										),
										value: 'none',
									},
									{
										label: __(
											'Small',
											'wpwing-sticky-block'
										),
										value: 'sm',
									},
									{
										label: __(
											'Medium',
											'wpwing-sticky-block'
										),
										value: 'md',
									},
									{
										label: __(
											'Large',
											'wpwing-sticky-block'
										),
										value: 'lg',
									},
								] }
								onChange={ ( value ) =>
									setAttributes( { stickyShadow: value } )
								}
								help={ __(
									'Adds a drop shadow beneath the block once it becomes sticky.',
									'wpwing-sticky-block'
								) }
							/>
						</PanelRow>

						<hr
							style={ {
								margin: '8px 0 16px',
								borderColor: 'rgba(0,0,0,.1)',
								borderStyle: 'solid',
							} }
						/>

						<BoxControl
							label={ __(
								'Padding when sticky (px)',
								'wpwing-sticky-block'
							) }
							values={ {
								top: `${ stickyPaddingTop }px`,
								right: `${ stickyPaddingRight }px`,
								bottom: `${ stickyPaddingBottom }px`,
								left: `${ stickyPaddingLeft }px`,
							} }
							units={ [
								{ value: 'px', label: 'px', default: 0 },
							] }
							onChange={ ( next ) =>
								setAttributes( {
									stickyPaddingTop:
										parseInt( next.top ?? '0', 10 ) || 0,
									stickyPaddingBottom:
										parseInt( next.bottom ?? '0', 10 ) || 0,
									stickyPaddingLeft:
										parseInt( next.left ?? '0', 10 ) || 0,
									stickyPaddingRight:
										parseInt( next.right ?? '0', 10 ) || 0,
								} )
							}
							help={ __(
								'Padding applied to all sides only while the block is sticky.',
								'wpwing-sticky-block'
							) }
						/>

						<hr
							style={ {
								margin: '16px 0',
								borderColor: 'rgba(0,0,0,.1)',
								borderStyle: 'solid',
							} }
						/>

						<PanelRow>
							<SelectControl
								label={ __(
									'Border when sticky',
									'wpwing-sticky-block'
								) }
								value={ stickyBorderStyle }
								options={ [
									{
										label: __(
											'None',
											'wpwing-sticky-block'
										),
										value: 'none',
									},
									{
										label: __(
											'Solid',
											'wpwing-sticky-block'
										),
										value: 'solid',
									},
									{
										label: __(
											'Dashed',
											'wpwing-sticky-block'
										),
										value: 'dashed',
									},
								] }
								onChange={ ( value ) =>
									setAttributes( {
										stickyBorderStyle: value,
									} )
								}
								help={ __(
									'Adds a border only while the block is sticky.',
									'wpwing-sticky-block'
								) }
							/>
						</PanelRow>
						{ stickyBorderStyle !== 'none' && (
							<>
								<PanelRow>
									<RangeControl
										label={ __(
											'Border width (px)',
											'wpwing-sticky-block'
										) }
										value={ stickyBorderWidth }
										min={ 1 }
										max={ 10 }
										onChange={ ( value ) =>
											setAttributes( {
												stickyBorderWidth: value,
											} )
										}
									/>
								</PanelRow>
								<BaseControl>
									<BaseControl.VisualLabel>
										{ __(
											'Border color when sticky',
											'wpwing-sticky-block'
										) }
									</BaseControl.VisualLabel>
									<ColorPalette
										value={ stickyBorderColor }
										onChange={ ( value ) =>
											setAttributes( {
												stickyBorderColor: value ?? '',
											} )
										}
									/>
								</BaseControl>
							</>
						) }
						<PanelRow>
							<RangeControl
								label={ __(
									'Border radius when sticky (px)',
									'wpwing-sticky-block'
								) }
								value={ stickyBorderRadius }
								min={ 0 }
								max={ 50 }
								onChange={ ( value ) =>
									setAttributes( {
										stickyBorderRadius: value ?? 0,
									} )
								}
								help={ __(
									"Rounds the block's corners only while it is sticky.",
									'wpwing-sticky-block'
								) }
							/>
						</PanelRow>

						<hr
							style={ {
								margin: '16px 0',
								borderColor: 'rgba(0,0,0,.1)',
								borderStyle: 'solid',
							} }
						/>

						{ ! isContainerMode && (
							<PanelRow>
								<ToggleControl
									label={ __(
										'Full width when sticky',
										'wpwing-sticky-block'
									) }
									checked={ fullWidthWhenSticky }
									onChange={ () =>
										setAttributes( {
											fullWidthWhenSticky:
												! fullWidthWhenSticky,
										} )
									}
									help={ __(
										'Expands the block to span the full viewport width when sticky.',
										'wpwing-sticky-block'
									) }
								/>
							</PanelRow>
						) }
						<PanelRow>
							<RangeControl
								label={ __(
									'Min width when sticky (px)',
									'wpwing-sticky-block'
								) }
								value={ stickyMinWidth }
								min={ 0 }
								max={ 1920 }
								onChange={ ( value ) =>
									setAttributes( {
										stickyMinWidth: value ?? 0,
									} )
								}
								help={ __(
									'Prevents the block from shrinking below this width while sticky. 0 = no minimum.',
									'wpwing-sticky-block'
								) }
							/>
						</PanelRow>
						<PanelRow>
							<RangeControl
								label={ __(
									'Max width when sticky (px)',
									'wpwing-sticky-block'
								) }
								value={ stickyMaxWidth }
								min={ 0 }
								max={ 1920 }
								onChange={ ( value ) =>
									setAttributes( {
										stickyMaxWidth: value ?? 0,
									} )
								}
								help={ __(
									"Caps the block's width while sticky. 0 = no maximum.",
									'wpwing-sticky-block'
								) }
							/>
						</PanelRow>
						<PanelRow>
							<RangeControl
								label={ __(
									'Scale when sticky (%)',
									'wpwing-sticky-block'
								) }
								value={ stickyScale }
								min={ 50 }
								max={ 100 }
								onChange={ ( value ) =>
									setAttributes( {
										stickyScale: value ?? 100,
									} )
								}
								help={ __(
									'Shrinks the block to this percentage of its size when sticky. Useful for logos or nav bars that scale down on scroll.',
									'wpwing-sticky-block'
								) }
							/>
						</PanelRow>
						{ ! isContainerMode && (
							<PanelRow>
								<SelectControl
									label={ __(
										'Entry & exit transition',
										'wpwing-sticky-block'
									) }
									value={ stickyTransition }
									options={ [
										{
											label: __(
												'None',
												'wpwing-sticky-block'
											),
											value: 'none',
										},
										{
											label: __(
												'Fade',
												'wpwing-sticky-block'
											),
											value: 'fade',
										},
										{
											label: __(
												'Slide',
												'wpwing-sticky-block'
											),
											value: 'slide',
										},
										{
											label: __(
												'Fade + Slide',
												'wpwing-sticky-block'
											),
											value: 'fade-slide',
										},
									] }
									onChange={ ( value ) =>
										setAttributes( {
											stickyTransition: value,
										} )
									}
									help={ __(
										'Animation played when the block enters and exits the sticky state.',
										'wpwing-sticky-block'
									) }
								/>
							</PanelRow>
						) }
						{ ! isContainerMode && stickyTransition !== 'none' && (
							<>
								<PanelRow>
									<RangeControl
										label={ __(
											'Transition duration (ms)',
											'wpwing-sticky-block'
										) }
										value={ stickyTransitionDuration }
										min={ 50 }
										max={ 600 }
										onChange={ ( value ) =>
											setAttributes( {
												stickyTransitionDuration: value,
											} )
										}
										help={ __(
											'How long the entry animation takes in milliseconds.',
											'wpwing-sticky-block'
										) }
									/>
								</PanelRow>
								<PanelRow>
									<SelectControl
										label={ __(
											'Transition easing',
											'wpwing-sticky-block'
										) }
										value={ stickyTransitionEasing }
										options={ [
											{
												label: __(
													'Ease (default)',
													'wpwing-sticky-block'
												),
												value: 'ease',
											},
											{
												label: __(
													'Ease in',
													'wpwing-sticky-block'
												),
												value: 'ease-in',
											},
											{
												label: __(
													'Ease out',
													'wpwing-sticky-block'
												),
												value: 'ease-out',
											},
											{
												label: __(
													'Ease in-out',
													'wpwing-sticky-block'
												),
												value: 'ease-in-out',
											},
											{
												label: __(
													'Linear',
													'wpwing-sticky-block'
												),
												value: 'linear',
											},
										] }
										onChange={ ( value ) =>
											setAttributes( {
												stickyTransitionEasing: value,
											} )
										}
										help={ __(
											'Controls the acceleration curve of the animation.',
											'wpwing-sticky-block'
										) }
									/>
								</PanelRow>
							</>
						) }
					</PanelBody>

					<PanelBody
						title={ __( 'Accessibility', 'wpwing-sticky-block' ) }
						initialOpen={ false }
					>
						<PanelRow>
							<TextControl
								label={ __(
									'ARIA label',
									'wpwing-sticky-block'
								) }
								value={ ariaLabel }
								placeholder={ __(
									'e.g. Site navigation',
									'wpwing-sticky-block'
								) }
								onChange={ ( value ) =>
									setAttributes( { ariaLabel: value } )
								}
								help={ __(
									'Adds an aria-label attribute to the sticky wrapper, improving screen reader context. Leave blank to omit.',
									'wpwing-sticky-block'
								) }
							/>
						</PanelRow>
					</PanelBody>

					<PanelBody
						title={ __( 'Advanced', 'wpwing-sticky-block' ) }
						initialOpen={ false }
					>
						<PanelRow>
							<TextControl
								label={ __(
									'CSS class when sticky',
									'wpwing-sticky-block'
								) }
								value={ stickyExtraClass }
								placeholder="my-sticky-class"
								onChange={ ( value ) =>
									setAttributes( { stickyExtraClass: value } )
								}
								help={ __(
									'Extra CSS classes added to the block when it is sticky. Separate multiple classes with spaces.',
									'wpwing-sticky-block'
								) }
							/>
						</PanelRow>
					</PanelBody>
				</Panel>
			</InspectorControls>

			{ selectorMode ? (
				<div
					className={ `wpwing-sticky-selector-placeholder${
						selectorStatus === 'empty' ? ' is-warning' : ''
					}${ selectorStatus === 'invalid' ? ' is-error' : '' }` }
				>
					<p className="wpwing-sticky-selector-placeholder__title">
						{ __(
							'Sticky Block - Selector Mode',
							'wpwing-sticky-block'
						) }
					</p>
					{ selectorStatus === 'valid' && (
						<>
							<p className="wpwing-sticky-selector-placeholder__target">
								{ __( 'Target:', 'wpwing-sticky-block' ) }{ ' ' }
								<code>{ trimmedSelector }</code>
							</p>
							<p className="wpwing-sticky-selector-placeholder__note">
								{ __(
									'Hidden on the frontend. Applies your sticky settings to the first element matching this selector, or degrades safely if no element matches.',
									'wpwing-sticky-block'
								) }
							</p>
						</>
					) }
					{ selectorStatus === 'empty' && (
						<p className="wpwing-sticky-selector-placeholder__note">
							{ __(
								'No CSS selector configured. Enter a target selector (e.g. header.site-header or #masthead) in the Sticky Options sidebar.',
								'wpwing-sticky-block'
							) }
						</p>
					) }
					{ selectorStatus === 'invalid' && (
						<p className="wpwing-sticky-selector-placeholder__note">
							{ __(
								'Invalid CSS selector:',
								'wpwing-sticky-block'
							) }{ ' ' }
							<code>{ trimmedSelector }</code>{ ' ' }
							{ __(
								'- fix the selector in the Sticky Options sidebar.',
								'wpwing-sticky-block'
							) }
						</p>
					) }
				</div>
			) : (
				<>
					{ dismissible && (
						<button
							type="button"
							className={ `wpwing-sticky-dismiss wpwing-sticky-dismiss--${ dismissButtonPosition }` }
							style={
								Object.keys( dismissStyle ).length
									? dismissStyle
									: undefined
							}
							aria-label={ __(
								'Dismiss',
								'wpwing-sticky-block'
							) }
							onClick={ ( e ) => e.preventDefault() }
						>
							<svg
								width="14"
								height="14"
								viewBox="0 0 14 14"
								aria-hidden="true"
								focusable="false"
							>
								<path
									d="M1 1l12 12M13 1L1 13"
									stroke="currentColor"
									strokeWidth="2"
									fill="none"
								/>
							</svg>
						</button>
					) }

					<InnerBlocks />
				</>
			) }
		</div>
	);
}

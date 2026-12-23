const path = require( 'node:path' );
const { test, expect } = require( '@playwright/test' );

async function loadFixture( page, name ) {
	await page.goto(
		`file://${ path.resolve( `tests/fixtures/${ name }.html` ) }`
	);
}

async function scrollAndWait( page, position ) {
	await page.evaluate(
		( scrollY ) => window.scrollTo( 0, scrollY ),
		position
	);
	await page.waitForTimeout( 200 );
}

test.describe( 'universal sticky rules and shortcode markup', () => {
	test( 'global-rule footer marker and shortcode markup work natively with frontend.js', async ( {
		page,
	} ) => {
		const errors = [];
		page.on( 'console', ( msg ) => {
			if ( msg.type() === 'error' ) {
				errors.push( msg.text() );
			}
		} );
		page.on( 'pageerror', ( err ) => errors.push( err.message ) );

		await loadFixture( page, 'sticky-universal' );

		const globalMarker = page.locator( '#global-rule-marker' );
		const shortcodeSelectorMarker = page.locator(
			'#shortcode-selector-marker'
		);
		const masthead = page.locator( '#masthead' );
		const primaryNav = page.locator( '.site-header-primary-section' );
		const shortcodeBar = page.locator( '#shortcode-wrapper' );

		await expect( globalMarker ).toBeHidden();
		await expect( shortcodeSelectorMarker ).toBeHidden();
		await expect( masthead ).toHaveClass( /wpwing-sticky-target/ );
		await expect( masthead ).toHaveClass( /is-not-sticky/ );
		await expect( primaryNav ).toHaveClass( /wpwing-sticky-target/ );
		await expect( shortcodeBar ).toHaveClass( /is-not-sticky/ );

		await scrollAndWait( page, 500 );

		await expect( masthead ).toHaveClass( /is-sticky/ );
		await expect( masthead ).toHaveCSS( 'position', 'fixed' );
		await expect( masthead ).toHaveCSS( 'top', '12px' );
		await expect( masthead ).toHaveCSS( 'z-index', '999' );
		await expect( masthead ).toHaveCSS(
			'background-color',
			'rgb(255, 255, 255)'
		);

		const viewportWidth = await page.evaluate( () => window.innerWidth );
		const mastheadBox = await masthead.boundingBox();
		expect( mastheadBox.x ).toBe( 0 );
		expect( Math.round( mastheadBox.width ) ).toBe( viewportWidth );

		await expect( shortcodeBar ).toHaveClass( /is-sticky/ );
		await expect( shortcodeBar ).toHaveClass( /is-sticky--bottom/ );
		await expect( shortcodeBar ).toHaveCSS( 'position', 'fixed' );
		await expect( shortcodeBar ).toHaveCSS( 'bottom', '16px' );
		await expect( shortcodeBar ).toHaveCSS( 'z-index', '250' );
		await expect( shortcodeBar ).toHaveCSS(
			'background-color',
			'rgb(17, 24, 39)'
		);

		await expect( primaryNav ).toHaveClass( /is-sticky/ );
		await expect( primaryNav ).toHaveCSS( 'top', '80px' );

		// Scrolling up unsticks the scroll_direction="down" target while keeping "always" targets stuck.
		await scrollAndWait( page, 420 );
		await expect( primaryNav ).toHaveClass( /is-not-sticky/ );
		await expect( masthead ).toHaveClass( /is-sticky/ );

		await scrollAndWait( page, 0 );
		await expect( masthead ).toHaveClass( /is-not-sticky/ );
		await expect( shortcodeBar ).toHaveClass( /is-not-sticky/ );

		expect( errors ).toEqual( [] );
	} );
} );

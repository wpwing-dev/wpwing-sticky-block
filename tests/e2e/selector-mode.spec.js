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

test.describe( 'selector mode', () => {
	test( 'sticks the matched element on scroll with styles and hides the marker block', async ( {
		page,
	} ) => {
		const errors = [];
		page.on( 'console', ( msg ) => {
			if ( msg.type() === 'error' ) {
				errors.push( msg.text() );
			}
		} );
		page.on( 'pageerror', ( err ) => errors.push( err.message ) );

		await loadFixture( page, 'sticky-selector-mode' );

		const marker = page.locator( '.wp-block-wpwing-sticky-block' );
		const header = page.locator( 'header.site-header' );

		await expect( marker ).toBeHidden();
		await expect( header ).toHaveClass( /wpwing-sticky-target/ );
		await expect( header ).toHaveClass( /is-not-sticky/ );

		await scrollAndWait( page, 400 );
		await expect( header ).toHaveClass( /is-sticky/ );
		await expect( header ).toHaveClass( /is-header-stuck/ );
		await expect( header ).toHaveCSS( 'position', 'fixed' );
		await expect( header ).toHaveCSS(
			'background-color',
			'rgb(255, 255, 255)'
		);

		const viewportWidth = await page.evaluate( () => window.innerWidth );
		const box = await header.boundingBox();
		expect( box.x ).toBe( 0 );
		expect( Math.round( box.width ) ).toBe( viewportWidth );

		await expect
			.poll( () => page.evaluate( () => window.__events ) )
			.toEqual( [ 'sticky:HEADER' ] );

		await scrollAndWait( page, 0 );
		await expect( header ).toHaveClass( /is-not-sticky/ );
		await expect( header ).not.toHaveClass( /is-header-stuck/ );
		await expect
			.poll( () => page.evaluate( () => window.__events ) )
			.toEqual( [ 'sticky:HEADER', 'unsticky:HEADER' ] );

		expect( errors ).toEqual( [] );
	} );

	test( 'degrades cleanly with zero console errors for unmatched, invalid, or empty selectors', async ( {
		page,
	} ) => {
		const errors = [];
		page.on( 'console', ( msg ) => {
			if ( msg.type() === 'error' ) {
				errors.push( msg.text() );
			}
		} );
		page.on( 'pageerror', ( err ) => errors.push( err.message ) );

		await loadFixture( page, 'sticky-selector-fallback' );
		await scrollAndWait( page, 600 );

		await expect( page.locator( '#marker-unmatched' ) ).toBeHidden();
		await expect( page.locator( '#marker-invalid' ) ).toBeHidden();
		await expect( page.locator( '#marker-empty' ) ).toBeHidden();
		await expect( page.locator( '#regular-content' ) ).toBeVisible();
		await expect( page.locator( '.wpwing-sticky-target' ) ).toHaveCount(
			0
		);

		expect( errors ).toEqual( [] );
	} );
} );

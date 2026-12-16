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

test.describe( 'frontend sticky behavior', () => {
	test( 'activates at the natural position and emits sticky events', async ( {
		page,
	} ) => {
		await loadFixture( page, 'sticky-default' );
		const block = page.locator( '.wp-block-wpwing-sticky-block' );

		await expect( block ).toHaveClass( /is-not-sticky/ );
		await scrollAndWait( page, 700 );
		await expect( block ).toHaveClass( /is-sticky/ );
		await expect( block ).toHaveCSS( 'position', 'fixed' );
		await expect
			.poll( () => page.evaluate( () => window.__events ) )
			.toEqual( [ 'sticky' ] );

		await scrollAndWait( page, 0 );
		await expect( block ).toHaveClass( /is-not-sticky/ );
		await expect
			.poll( () => page.evaluate( () => window.__events ) )
			.toEqual( [ 'sticky', 'unsticky' ] );
	} );

	test( 'waits for a percentage scroll trigger before revealing', async ( {
		page,
	} ) => {
		await loadFixture( page, 'sticky-percent' );
		const block = page.locator( '.wp-block-wpwing-sticky-block' );

		await expect( block ).toHaveCSS( 'visibility', 'hidden' );
		await scrollAndWait( page, 700 );
		await expect( block ).toHaveCSS( 'visibility', 'hidden' );

		await scrollAndWait( page, 2200 );
		await expect( block ).toHaveClass( /is-sticky/ );
		await expect( block ).toHaveCSS( 'visibility', 'visible' );
	} );

	test( 'preserves inline styles, guards selector mode bindings, updates offset/width on resize, and moves focus on dismiss', async ( {
		page,
	} ) => {
		await page.setViewportSize( { width: 1000, height: 800 } );
		await loadFixture( page, 'sticky-patch-2171' );

		const header = page.locator( 'header.custom-header' );
		const ancestor = page.locator( '.ancestor-guard' );

		await expect( ancestor ).not.toHaveClass( /wpwing-sticky-target/ );
		await expect( header ).toHaveClass( /wpwing-sticky-target/ );

		await scrollAndWait( page, 400 );
		await expect( header ).toHaveClass( /is-sticky/ );
		await expect( header ).toHaveCSS(
			'background-color',
			'rgb(255, 255, 255)'
		);
		await expect( header ).toHaveCSS( 'top', '42px' );
		expect( await page.evaluate( () => window.__stickyCount ) ).toBe( 1 );

		const wideWidth = Math.round( ( await header.boundingBox() ).width );
		expect( wideWidth ).toBe( 800 );

		// Cross below 783px admin bar breakpoint while stuck.
		await page.setViewportSize( { width: 700, height: 800 } );
		await page.waitForTimeout( 200 );
		await expect( header ).toHaveCSS( 'top', '10px' );
		const narrowWidth = Math.round( ( await header.boundingBox() ).width );
		expect( narrowWidth ).toBe( 560 );

		// Unstick and verify original inline styles are restored.
		await scrollAndWait( page, 0 );
		await expect( header ).toHaveClass( /is-not-sticky/ );
		const restored = await header.evaluate( ( el ) => ( {
			bg: el.style.backgroundColor,
			pl: el.style.paddingLeft,
			op: el.style.opacity,
		} ) );
		expect( restored ).toEqual( {
			bg: 'rgb(10, 20, 30)',
			pl: '12px',
			op: '0.9',
		} );

		// Dismiss button moves keyboard focus safely before hiding block.
		const dismissBtn = page.locator(
			'#dismiss-block .wpwing-sticky-dismiss'
		);
		await dismissBtn.focus();
		await dismissBtn.press( 'Enter' );
		await expect( page.locator( '#dismiss-block' ) ).toBeHidden();
		await expect( page.locator( '#next-link' ) ).toBeFocused();
	} );
} );

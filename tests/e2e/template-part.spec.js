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

test.describe( 'template part sticky header', () => {
	test( 'sticks when scrolled in logged-out state with full width', async ( {
		page,
	} ) => {
		await loadFixture( page, 'sticky-template-part-logged-out' );
		const block = page.locator( '.wp-block-wpwing-sticky-block' );

		// Initial state at top of page (scrollY = 0)
		await expect( block ).toHaveClass( /is-sticky/ );
		await expect( block ).toHaveCSS( 'position', 'fixed' );

		// Top should be 0px without admin bar
		const top = await block.evaluate(
			( el ) => window.getComputedStyle( el ).top
		);
		expect( top ).toBe( '0px' );

		// Full-width styling: left: 0, right: 0
		const left = await block.evaluate(
			( el ) => window.getComputedStyle( el ).left
		);
		const right = await block.evaluate(
			( el ) => window.getComputedStyle( el ).right
		);
		expect( left ).toBe( '0px' );
		expect( right ).toBe( '0px' );

		// Check bounding rect covers viewport width
		const viewportWidth = await page.evaluate( () => window.innerWidth );
		const box = await block.boundingBox();
		expect( box.x ).toBe( 0 );
		expect( Math.round( box.width ) ).toBe( viewportWidth );
	} );

	test( 'sticks with admin bar offset when logged in', async ( { page } ) => {
		await loadFixture( page, 'sticky-template-part' );
		const block = page.locator( '.wp-block-wpwing-sticky-block' );

		// Fixed with admin bar offset at top
		await expect( block ).toHaveClass( /is-sticky/ );
		await expect( block ).toHaveCSS( 'position', 'fixed' );

		// Admin bar is 32px height (>783px window width), top should be 32px
		const top = await block.evaluate(
			( el ) => window.getComputedStyle( el ).top
		);
		expect( top ).toBe( '32px' );

		const box = await block.boundingBox();
		expect( box.y ).toBe( 32 );
	} );

	test( 'sub-header in template part stays in flow until scrolled past top banner', async ( {
		page,
	} ) => {
		await loadFixture( page, 'sticky-template-part-sub-header' );
		const block = page.locator( '#sub-sticky-header' );

		// Initially below 40px announcement bar, so it should be not sticky yet
		await expect( block ).toHaveClass( /is-not-sticky/ );

		// Scroll past 40px banner
		await scrollAndWait( page, 100 );
		await expect( block ).toHaveClass( /is-sticky/ );
		await expect( block ).toHaveCSS( 'position', 'fixed' );

		// Top should be offset by admin bar (32px)
		const top = await block.evaluate(
			( el ) => window.getComputedStyle( el ).top
		);
		expect( top ).toBe( '32px' );

		// Scroll back to top
		await scrollAndWait( page, 0 );
		await expect( block ).toHaveClass( /is-not-sticky/ );
	} );

	test( 'full-width when sticky expands across viewport even when template part is constrained', async ( {
		page,
	} ) => {
		await loadFixture( page, 'sticky-template-part-constrained' );
		const block = page.locator( '#sticky-header-fullwidth' );

		// In sticky position with fullWidthWhenSticky, it spans full viewport
		await expect( block ).toHaveClass( /is-sticky/ );
		const viewportWidth = await page.evaluate( () => window.innerWidth );
		const stickyBox = await block.boundingBox();
		expect( stickyBox.x ).toBe( 0 );
		expect( Math.round( stickyBox.width ) ).toBe( viewportWidth );
	} );
} );

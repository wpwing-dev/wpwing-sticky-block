// Captures WordPress.org listing screenshots and regenerates readme.txt's Screenshots section from the same list. Run via `make screenshots`.
'use strict';

const fs = require( 'fs' );
const path = require( 'path' );
const { chromium, expect } = require( '@playwright/test' );

const BASE_URL = process.env.WP_BASE_URL || 'https://sticky-block.local';
const REPO_ROOT = path.join( __dirname, '..' );
const OUT_DIR = path.join( REPO_ROOT, 'wporg-assets' );
const README_PATH = path.join( REPO_ROOT, 'src', 'readme.txt' );
const VIEWPORT = { width: 1280, height: 800 };

function shotPath( file ) {
	return path.join( OUT_DIR, file );
}

async function login( page ) {
	await page.goto( `${ BASE_URL }/wp-login.php` );
	if ( page.url().includes( 'wp-login.php' ) ) {
		await page.fill( '#user_login', 'admin' );
		await page.fill( '#user_pass', 'password' );
		await page.click( '#wp-submit' );
		await page.waitForURL( /wp-admin/ );
	}
}

async function getItem( page, type, slug ) {
	const res = await page.request.get(
		`${ BASE_URL }/index.php?rest_route=/wp/v2/${ type }&slug=${ slug }`
	);
	const [ item ] = await res.json();
	if ( ! item ) {
		throw new Error(
			`No published ${ type } found with slug "${ slug }". Run "make demo-content" first.`
		);
	}
	return item;
}

// The block editor shows a one-time "Welcome to the editor" tour on a fresh profile.
async function dismissWelcomeGuide( page ) {
	const modal = page.locator( '.components-modal__screen-overlay' );
	try {
		await modal.waitFor( { state: 'visible', timeout: 4000 } );
		await page.keyboard.press( 'Escape' );
		await modal.waitFor( { state: 'hidden', timeout: 4000 } );
	} catch {
		// No welcome guide this run - already dismissed for this browser profile.
	}
}

// Clicking the sticky block's canvas element usually lands on its inner content
// (e.g. the child paragraph), selecting that instead - use the toolbar's "Select
// parent block" action to land on the sticky block wrapper itself, then make sure
// the sidebar is open on the Block tab.
async function selectStickyBlockAndOpenSidebar( page, frame ) {
	const block = frame.locator( '.wp-block-wpwing-sticky-block' ).first();
	await block.waitFor();
	await block.click();
	const selectParent = page.locator(
		'button[aria-label^="Select parent block"]'
	);
	if ( await selectParent.isVisible() ) {
		await selectParent.click();
	}
	const sidebar = page.locator( '.interface-interface-skeleton__sidebar' );
	if ( ! ( await sidebar.isVisible() ) ) {
		await page.locator( 'button[aria-label="Settings"]' ).click();
	}
	await page
		.locator(
			'.interface-interface-skeleton__sidebar button[data-tab-id$="edit-post/block"]'
		)
		.click();
	return block;
}

// Screenshots a padded region around `selector` instead of the full viewport - corner-anchored
// blocks (Floating CTA, Cookie Notice Bar) otherwise get lost in a mostly-empty page screenshot.
async function screenshotAround( page, selector, filePath, padding = 40 ) {
	const box = await page.locator( selector ).boundingBox();
	const viewport = page.viewportSize();
	const clip = {
		x: Math.max( 0, box.x - padding ),
		y: Math.max( 0, box.y - padding ),
		width: Math.min( viewport.width, box.width + padding * 2 ),
		height: Math.min( viewport.height, box.height + padding * 2 ),
	};
	clip.width = Math.min( clip.width, viewport.width - clip.x );
	clip.height = Math.min( clip.height, viewport.height - clip.y );
	await page.screenshot( { path: filePath, clip } );
}

// Scrolls in steps until `selector` carries the is-sticky class (or maxScroll is reached),
// rather than pre-computing a scroll offset for each demo page's own layout and reveal mode.
async function scrollUntilStuck(
	page,
	selector,
	{ maxScroll = 20000, step = 250, nth = 0 } = {}
) {
	const locator = page.locator( selector ).nth( nth );
	for ( let y = 0; y <= maxScroll; y += step ) {
		await page.evaluate( ( scrollY ) => window.scrollTo( 0, scrollY ), y );
		await page.waitForTimeout( 120 );
		const stuck = await locator
			.evaluate( ( el ) => el.classList.contains( 'is-sticky' ) )
			.catch( () => false );
		if ( stuck ) {
			return true;
		}
	}
	return false;
}

const SHOTS = [
	{
		file: 'screenshot-1.png',
		caption:
			'The block in action on the frontend in sticky (fixed) position, styled with a background color, shadow, and dismiss button.',
		context: 'front',
		capture: async ( page ) => {
			const item = await getItem( page, 'pages', 'sticky-demo-article' );
			await page.goto( item.link );
			const selector = '.wp-block-wpwing-sticky-block';
			await page.locator( selector ).waitFor( { state: 'attached' } );
			await scrollUntilStuck( page, selector );
			await page.screenshot( { path: shotPath( 'screenshot-1.png' ) } );
		},
	},
	{
		file: 'screenshot-2.png',
		caption:
			'Sticky Block for Gutenberg and its four ready-made patterns in the block inserter.',
		context: 'admin',
		capture: async ( page ) => {
			await page.goto(
				`${ BASE_URL }/wp-admin/post-new.php?post_type=page`
			);
			await dismissWelcomeGuide( page );
			await page.locator( 'button[aria-label="Block Inserter"]' ).click();
			const search = page.locator(
				'.block-editor-inserter__search input[type="search"]'
			);
			await search.waitFor();
			await search.fill( 'sticky' );
			// The results list re-renders a couple of times after fill (debounce + async
			// search) - wait for it to settle on just the 5 sticky-related items rather
			// than screenshotting an intermediate state (e.g. the full default block list).
			const items = page.locator(
				'.block-editor-block-types-list__item'
			);
			await expect( items ).toHaveCount( 5 );
			await items.filter( { hasText: 'Back to Top' } ).waitFor();
			const panel = page.locator( '.block-editor-inserter__menu' );
			await panel.screenshot( { path: shotPath( 'screenshot-2.png' ) } );
		},
	},
	{
		file: 'screenshot-3.png',
		caption:
			'A sticky block with inner content, previewing its sticky-state styles in the editor.',
		context: 'admin',
		capture: async ( page ) => {
			const item = await getItem( page, 'pages', 'sticky-demo-article' );
			await page.goto(
				`${ BASE_URL }/wp-admin/post.php?post=${ item.id }&action=edit`
			);
			await dismissWelcomeGuide( page );
			const frame = page.frameLocator( 'iframe[name="editor-canvas"]' );
			// The block renders its plain (unstuck) look by default - flip the "Preview
			// sticky styles in editor" toggle so the screenshot shows the actual sticky
			// background/padding/shadow/dismiss-button design, not a bare white box.
			const block = await selectStickyBlockAndOpenSidebar( page, frame );
			await page
				.locator( 'text=Preview sticky styles in editor' )
				.click();
			await page.waitForTimeout( 300 );
			await block.screenshot( { path: shotPath( 'screenshot-3.png' ) } );
		},
	},
	{
		file: 'screenshot-4.png',
		caption:
			'The block settings sidebar - Sticky Options, Behavior, Responsive, Accessibility, and Sticky State Styles panels.',
		context: 'admin',
		capture: async ( page ) => {
			const item = await getItem( page, 'pages', 'sticky-demo-article' );
			await page.goto(
				`${ BASE_URL }/wp-admin/post.php?post=${ item.id }&action=edit`
			);
			await dismissWelcomeGuide( page );
			const frame = page.frameLocator( 'iframe[name="editor-canvas"]' );
			await selectStickyBlockAndOpenSidebar( page, frame );
			const sidebar = page.locator(
				'.interface-interface-skeleton__sidebar'
			);
			await sidebar.screenshot( {
				path: shotPath( 'screenshot-4.png' ),
			} );
		},
	},
	{
		file: 'screenshot-5.png',
		caption:
			'Within parent container mode - a sidebar block that stays confined to its column and scrolls away at the end of the section.',
		context: 'front',
		capture: async ( page ) => {
			const item = await getItem( page, 'pages', 'sticky-demo-sidebar' );
			await page.goto( item.link );
			const selector = '.wp-block-wpwing-sticky-block';
			await page.locator( selector ).waitFor( { state: 'attached' } );
			await scrollUntilStuck( page, selector );
			// The columns block is short, so a full-viewport shot is mostly empty space
			// and footer once scrolled far enough to trigger - crop to the columns area,
			// which still shows the sticky sidebar alongside its article context.
			await page
				.locator( '.wp-block-columns' )
				.first()
				.screenshot( { path: shotPath( 'screenshot-5.png' ) } );
		},
	},
	{
		file: 'screenshot-6.png',
		caption:
			'The Floating CTA preset stuck in the corner of the viewport, widened to a minimum sticky width.',
		context: 'front',
		capture: async ( page ) => {
			const item = await getItem(
				page,
				'pages',
				'sticky-demo-floating-cta'
			);
			await page.goto( item.link );
			const selector = '.wp-block-wpwing-sticky-block';
			await page.locator( selector ).waitFor( { state: 'attached' } );
			await scrollUntilStuck( page, selector );
			await screenshotAround(
				page,
				selector,
				shotPath( 'screenshot-6.png' )
			);
		},
	},
	{
		file: 'screenshot-7.png',
		caption:
			'The Cookie Notice Bar preset stuck at the bottom of the viewport with a dismiss button.',
		context: 'front',
		capture: async ( page ) => {
			const item = await getItem(
				page,
				'pages',
				'sticky-demo-cookie-notice'
			);
			await page.goto( item.link );
			const selector = '.wp-block-wpwing-sticky-block';
			await page.locator( selector ).waitFor( { state: 'attached' } );
			await scrollUntilStuck( page, selector );
			await screenshotAround(
				page,
				selector,
				shotPath( 'screenshot-7.png' ),
				80
			);
		},
	},
	{
		file: 'screenshot-8.png',
		caption:
			'Two independent sticky blocks - top and bottom - active on the same page, each with its own trigger and styles.',
		context: 'front',
		capture: async ( page ) => {
			const item = await getItem( page, 'pages', 'sticky-demo-multiple' );
			await page.goto( item.link );
			const selector = '.wp-block-wpwing-sticky-block';
			await page
				.locator( selector )
				.first()
				.waitFor( { state: 'attached' } );
			// Scrolling past the second (bottom) block's trigger also keeps the first stuck.
			await scrollUntilStuck( page, selector, { nth: 1 } );
			await page.screenshot( { path: shotPath( 'screenshot-8.png' ) } );
		},
	},
];

function updateReadme() {
	const readme = fs.readFileSync( README_PATH, 'utf8' );
	const list = SHOTS.map(
		( shot, i ) => `${ i + 1 }. ${ shot.caption }`
	).join( '\n' );
	const pattern = /== Screenshots ==\n\n(?:\d+\..*\n)*\n/;
	if ( ! pattern.test( readme ) ) {
		throw new Error(
			'Could not find a "== Screenshots ==" section in readme.txt to update.'
		);
	}
	const updated = readme.replace(
		pattern,
		() => `== Screenshots ==\n\n${ list }\n\n`
	);
	fs.writeFileSync( README_PATH, updated );
}

async function main() {
	fs.mkdirSync( OUT_DIR, { recursive: true } );

	let chromeExecutable = process.env.CHROME_PATH;
	if ( ! chromeExecutable ) {
		if ( fs.existsSync( '/usr/bin/google-chrome' ) ) {
			chromeExecutable = '/usr/bin/google-chrome';
		} else if (
			fs.existsSync(
				'/home/tapan/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome'
			)
		) {
			chromeExecutable =
				'/home/tapan/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome';
		}
	}

	const browser = await chromium.launch( {
		executablePath: chromeExecutable,
		args: [ '--no-sandbox', '--disable-dev-shm-usage' ],
	} );
	const adminPage = await (
		await browser.newContext( {
			viewport: VIEWPORT,
			ignoreHTTPSErrors: true,
		} )
	).newPage();
	const frontPage = await (
		await browser.newContext( {
			viewport: VIEWPORT,
			ignoreHTTPSErrors: true,
		} )
	).newPage();
	await login( adminPage );

	for ( const shot of SHOTS ) {
		const page = shot.context === 'front' ? frontPage : adminPage;
		process.stdout.write(
			`Capturing ${ shot.file } (${ shot.caption })... `
		);
		await shot.capture( page );
		console.log( 'done' );
	}

	await browser.close();
	updateReadme();
	console.log(
		`\nWrote ${ SHOTS.length } screenshots to wporg-assets/ and updated readme.txt.`
	);
}

main().catch( ( err ) => {
	console.error( '\nscreenshot capture failed:', err );
	process.exit( 1 );
} );

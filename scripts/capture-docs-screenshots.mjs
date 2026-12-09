/**
 * Captures high-DPI (2x) documentation screenshots for docs/USER_MANUAL.md
 * into docs/screenshots/ using Playwright and the local WordPress environment.
 *
 * Usage:
 *   node scripts/capture-docs-screenshots.mjs
 *
 * Environment variables (optional):
 *   WP_BASE_URL  - Local WordPress URL (default: https://sticky-block.local)
 *   WP_USERNAME  - WP Admin username (default: admin)
 *   WP_PASSWORD  - WP Admin password (default: password)
 *   CHROME_PATH  - Path to Chromium/Chrome executable (auto-detected if omitted)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, expect } from '@playwright/test';

const __filename = fileURLToPath( import.meta.url );
const __dirname = path.dirname( __filename );

const BASE_URL = process.env.WP_BASE_URL || 'https://sticky-block.local';
const USERNAME = process.env.WP_USERNAME || 'admin';
const PASSWORD = process.env.WP_PASSWORD || 'password';
const REPO_ROOT = path.resolve( __dirname, '..' );
const OUT_DIR = path.join( REPO_ROOT, 'docs', 'screenshots' );
const VIEWPORT = { width: 1280, height: 800 };
const DEVICE_SCALE_FACTOR = 2;

function shotPath( filename ) {
	return path.join( OUT_DIR, filename );
}

function resolveChromeExecutable() {
	if ( process.env.CHROME_PATH && fs.existsSync( process.env.CHROME_PATH ) ) {
		return process.env.CHROME_PATH;
	}
	const candidates = [
		'/usr/bin/google-chrome',
		'/usr/bin/chromium',
		'/usr/bin/chromium-browser',
	];
	for ( const candidate of candidates ) {
		if ( fs.existsSync( candidate ) ) {
			return candidate;
		}
	}
	return undefined;
}

async function login( page ) {
	await page.goto( `${ BASE_URL }/wp-login.php`, {
		waitUntil: 'domcontentloaded',
	} );
	if ( page.url().includes( 'wp-login.php' ) ) {
		await page.fill( '#user_login', USERNAME );
		await page.fill( '#user_pass', PASSWORD );
		await page.click( '#wp-submit' );
		await page.waitForURL( /wp-admin/ );
	}
}

async function getPageBySlug( page, slug ) {
	const res = await page.request.get(
		`${ BASE_URL }/index.php?rest_route=/wp/v2/pages&slug=${ slug }`
	);
	const items = await res.json();
	const item = Array.isArray( items ) ? items[ 0 ] : null;
	if ( ! item ) {
		throw new Error(
			`No published page found with slug "${ slug }". Run "make demo-content" first.`
		);
	}
	return item;
}

async function dismissWelcomeGuide( page ) {
	const modal = page.locator( '.components-modal__screen-overlay' );
	try {
		await modal.waitFor( { state: 'visible', timeout: 3000 } );
		await page.keyboard.press( 'Escape' );
		await modal.waitFor( { state: 'hidden', timeout: 3000 } );
	} catch {
		// Welcome guide not displayed.
	}
}

async function selectStickyBlockAndOpenSidebar( page ) {
	const frame = page.frameLocator( 'iframe[name="editor-canvas"]' );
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

	const blockTab = page.locator(
		'.interface-interface-skeleton__sidebar button[data-tab-id$="edit-post/block"]'
	);
	if ( await blockTab.isVisible() ) {
		await blockTab.click();
	}

	return { frame, block, sidebar };
}

async function resetSidebarScroll( page, targetPanelTitle = null ) {
	await page.evaluate( ( title ) => {
		if ( document.activeElement instanceof HTMLElement ) {
			document.activeElement.blur();
		}
		const sidebar = document.querySelector(
			'.interface-interface-skeleton__sidebar'
		);
		if ( ! sidebar ) {
			return;
		}
		const scrollers = [
			sidebar,
			...sidebar.querySelectorAll(
				'.interface-complementary-area, .block-editor-block-inspector'
			),
		];
		for ( const el of scrollers ) {
			el.scrollTop = 0;
		}
		if ( title ) {
			const toggles = sidebar.querySelectorAll(
				'.components-panel__body-toggle'
			);
			for ( const toggle of toggles ) {
				if ( toggle.textContent?.trim() === title ) {
					toggle.scrollIntoView( { block: 'start' } );
					break;
				}
			}
		}
	}, targetPanelTitle );
	await page.waitForTimeout( 150 );
}

async function setPanelOpen( sidebar, title, shouldBeOpen ) {
	const toggle = sidebar
		.locator( `.components-panel__body-toggle:has-text("${ title }")` )
		.first();
	await toggle.waitFor();
	const expanded = await toggle.getAttribute( 'aria-expanded' );
	const isOpen = expanded === 'true';
	if ( isOpen !== shouldBeOpen ) {
		await toggle.click();
		await sidebar.page().waitForTimeout( 150 );
	}
}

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

async function screenshotAround( page, selector, filePath, padding = 48 ) {
	const box = await page.locator( selector ).first().boundingBox();
	if ( ! box ) {
		throw new Error( `Could not compute bounding box for ${ selector }` );
	}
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

const CAPTURES = [
	{
		file: 'block-inserter-presets.png',
		label: 'Block inserter showing Sticky Block and 4 presets',
		context: 'admin',
		run: async ( page ) => {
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

			const items = page.locator(
				'.block-editor-block-types-list__item'
			);
			await expect( items ).toHaveCount( 5 );
			await items.filter( { hasText: 'Back to Top' } ).waitFor();

			const panel = page.locator( '.block-editor-inserter__menu' );
			await panel.screenshot( {
				path: shotPath( 'block-inserter-presets.png' ),
			} );
		},
	},
	{
		file: 'block-inspector-sticky-options.png',
		label: 'Inspector panel: Sticky Options',
		context: 'admin',
		run: async ( page ) => {
			const item = await getPageBySlug( page, 'sticky-demo-article' );
			await page.goto(
				`${ BASE_URL }/wp-admin/post.php?post=${ item.id }&action=edit`
			);
			await dismissWelcomeGuide( page );
			const { sidebar } = await selectStickyBlockAndOpenSidebar( page );

			await setPanelOpen( sidebar, 'Sticky Options', true );
			await setPanelOpen( sidebar, 'Behavior', false );
			await setPanelOpen( sidebar, 'Responsive', false );
			await setPanelOpen( sidebar, 'Sticky State Styles', false );
			await setPanelOpen( sidebar, 'Accessibility', false );
			await setPanelOpen( sidebar, 'Advanced', false );
			await resetSidebarScroll( page, 'Sticky Options' );

			await sidebar.screenshot( {
				path: shotPath( 'block-inspector-sticky-options.png' ),
			} );
		},
	},
	{
		file: 'block-inspector-behavior.png',
		label: 'Inspector panel: Behavior',
		context: 'admin',
		run: async ( page ) => {
			const { sidebar } = await selectStickyBlockAndOpenSidebar( page );

			await setPanelOpen( sidebar, 'Sticky Options', false );
			await setPanelOpen( sidebar, 'Behavior', true );
			await setPanelOpen( sidebar, 'Responsive', false );
			await setPanelOpen( sidebar, 'Sticky State Styles', false );
			await setPanelOpen( sidebar, 'Accessibility', false );
			await setPanelOpen( sidebar, 'Advanced', false );
			await resetSidebarScroll( page, 'Behavior' );

			await sidebar.screenshot( {
				path: shotPath( 'block-inspector-behavior.png' ),
			} );
		},
	},
	{
		file: 'block-inspector-responsive-advanced.png',
		label: 'Inspector panels: Responsive, Accessibility, and Advanced',
		context: 'admin',
		run: async ( page ) => {
			const { sidebar } = await selectStickyBlockAndOpenSidebar( page );

			await setPanelOpen( sidebar, 'Sticky Options', false );
			await setPanelOpen( sidebar, 'Behavior', false );
			await setPanelOpen( sidebar, 'Responsive', true );
			await setPanelOpen( sidebar, 'Sticky State Styles', false );
			await setPanelOpen( sidebar, 'Accessibility', true );
			await setPanelOpen( sidebar, 'Advanced', true );
			await resetSidebarScroll( page, 'Responsive' );

			await sidebar.screenshot( {
				path: shotPath( 'block-inspector-responsive-advanced.png' ),
			} );
		},
	},
	{
		file: 'block-inspector-sticky-styles.png',
		label: 'Inspector panel: Sticky State Styles',
		context: 'admin',
		run: async ( page ) => {
			const { sidebar } = await selectStickyBlockAndOpenSidebar( page );

			await setPanelOpen( sidebar, 'Sticky Options', false );
			await setPanelOpen( sidebar, 'Behavior', false );
			await setPanelOpen( sidebar, 'Responsive', false );
			await setPanelOpen( sidebar, 'Sticky State Styles', true );
			await setPanelOpen( sidebar, 'Accessibility', false );
			await setPanelOpen( sidebar, 'Advanced', false );
			await resetSidebarScroll( page, 'Sticky State Styles' );

			await sidebar.screenshot( {
				path: shotPath( 'block-inspector-sticky-styles.png' ),
			} );
		},
	},
	{
		file: 'editor-sticky-style-preview.png',
		label: 'Editor canvas with Preview sticky styles toggled on',
		context: 'admin',
		run: async ( page ) => {
			const { block } = await selectStickyBlockAndOpenSidebar( page );
			const previewToggle = page.locator(
				'label:has-text("Preview sticky styles in editor")'
			);
			await previewToggle.click();
			await page.waitForTimeout( 300 );
			await block.screenshot( {
				path: shotPath( 'editor-sticky-style-preview.png' ),
			} );
		},
	},
	{
		file: 'frontend-top-sticky-bar.png',
		label: 'Frontend: Top sticky bar active on scroll',
		context: 'front',
		run: async ( page ) => {
			const item = await getPageBySlug( page, 'sticky-demo-article' );
			await page.goto( item.link );
			const selector = '.wp-block-wpwing-sticky-block';
			await page.locator( selector ).waitFor( { state: 'attached' } );
			await scrollUntilStuck( page, selector );
			await page.screenshot( {
				path: shotPath( 'frontend-top-sticky-bar.png' ),
			} );
		},
	},
	{
		file: 'frontend-sticky-sidebar.png',
		label: 'Frontend: Within parent container sticky sidebar',
		context: 'front',
		run: async ( page ) => {
			const item = await getPageBySlug( page, 'sticky-demo-sidebar' );
			await page.goto( item.link );
			const selector = '.wp-block-wpwing-sticky-block';
			await page.locator( selector ).waitFor( { state: 'attached' } );
			await scrollUntilStuck( page, selector );
			await page
				.locator( '.wp-block-columns' )
				.first()
				.screenshot( {
					path: shotPath( 'frontend-sticky-sidebar.png' ),
				} );
		},
	},
	{
		file: 'frontend-cookie-notice-bar.png',
		label: 'Frontend: Cookie Notice Bar preset at bottom',
		context: 'front',
		run: async ( page ) => {
			const item = await getPageBySlug(
				page,
				'sticky-demo-cookie-notice'
			);
			await page.goto( item.link );
			const selector = '.wp-block-wpwing-sticky-block';
			await page.locator( selector ).waitFor( { state: 'attached' } );
			await scrollUntilStuck( page, selector );
			await screenshotAround(
				page,
				selector,
				shotPath( 'frontend-cookie-notice-bar.png' ),
				80
			);
		},
	},
	{
		file: 'frontend-floating-cta.png',
		label: 'Frontend: Floating CTA preset in bottom-right corner',
		context: 'front',
		run: async ( page ) => {
			const item = await getPageBySlug(
				page,
				'sticky-demo-floating-cta'
			);
			await page.goto( item.link );
			const selector = '.wp-block-wpwing-sticky-block';
			await page.locator( selector ).waitFor( { state: 'attached' } );
			await scrollUntilStuck( page, selector );
			await screenshotAround(
				page,
				selector,
				shotPath( 'frontend-floating-cta.png' ),
				48
			);
		},
	},
	{
		file: 'frontend-multiple-sticky-blocks.png',
		label: 'Frontend: Multiple independent sticky blocks (top and bottom)',
		context: 'front',
		run: async ( page ) => {
			const item = await getPageBySlug( page, 'sticky-demo-multiple' );
			await page.goto( item.link );
			const selector = '.wp-block-wpwing-sticky-block';
			await page
				.locator( selector )
				.first()
				.waitFor( { state: 'attached' } );
			await scrollUntilStuck( page, selector, { nth: 1 } );
			await page.screenshot( {
				path: shotPath( 'frontend-multiple-sticky-blocks.png' ),
			} );
		},
	},
];

async function main() {
	fs.mkdirSync( OUT_DIR, { recursive: true } );

	const executablePath = resolveChromeExecutable();
	const browser = await chromium.launch( {
		headless: true,
		executablePath,
		args: [ '--no-sandbox', '--disable-dev-shm-usage' ],
	} );

	try {
		const contextOptions = {
			viewport: VIEWPORT,
			deviceScaleFactor: DEVICE_SCALE_FACTOR,
			ignoreHTTPSErrors: true,
		};

		const adminContext = await browser.newContext( contextOptions );
		const adminPage = await adminContext.newPage();
		const frontContext = await browser.newContext( contextOptions );
		const frontPage = await frontContext.newPage();

		await login( adminPage );

		for ( const capture of CAPTURES ) {
			const page = capture.context === 'front' ? frontPage : adminPage;
			process.stdout.write(
				`Capturing ${ capture.file } (${ capture.label })... `
			);
			await capture.run( page );
			console.log( 'done' );
		}

		console.log(
			`\nSaved ${ CAPTURES.length } screenshots to docs/screenshots/.`
		);
	} finally {
		await browser.close();
	}
}

main().catch( ( err ) => {
	console.error( '\nDocumentation screenshot capture failed:', err );
	process.exit( 1 );
} );

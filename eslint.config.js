const wpConfig = require( '@wordpress/scripts/config/eslint.config.cjs' );

module.exports = [
	// Compiled block assets, release artifacts, scripts, and SVN checkouts are excluded from lint.
	{ ignores: [ 'src/assets/public/**', 'dist/**', 'svn/**', 'scripts/**' ] },
	...( Array.isArray( wpConfig ) ? wpConfig : [ wpConfig ] ),
	{
		// @wordpress/* packages are webpack externals mapped to wp.* globals, not installed deps.
		settings: {
			'import/core-modules': [
				'@wordpress/block-editor',
				'@wordpress/blocks',
				'@wordpress/components',
				'@wordpress/element',
				'@wordpress/i18n',
			],
		},
	},
	{
		files: [ 'src/assets/src/frontend.js' ],
		languageOptions: {
			globals: {
				ResizeObserver: 'readonly',
				location: 'readonly',
				requestAnimationFrame: 'readonly',
			},
		},
		// The attribute readers parse a block's full data-* set in one pass before any early
		// return; splitting them to satisfy this rule would cost readability for no runtime gain.
		rules: { '@wordpress/no-unused-vars-before-return': 'off' },
	},
	{
		// Node CLI tooling reports progress on stdout.
		files: [ 'tools/**/*.js' ],
		rules: { 'no-console': 'off' },
	},
];

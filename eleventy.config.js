import {
	HtmlBasePlugin,
	IdAttributePlugin,
	InputPathToUrlTransformPlugin,
} from '@11ty/eleventy';
import { feedPlugin } from '@11ty/eleventy-plugin-rss';
import pluginSyntaxHighlight from '@11ty/eleventy-plugin-syntaxhighlight';
import { transform as esbuildTransform } from 'esbuild';
import { minify as minifyHtml } from 'html-minifier-terser';
import postcss from 'postcss';
import postcssCustomMedia from 'postcss-custom-media';
import { PurgeCSS } from 'purgecss';
import metadata from './_data/metadata.js';
import schema from './_data/schema.js';

export default function ( eleventyConfig ) {

	const business = schema.localBusiness;

	// Validate drafts before filtering them. Even the string "false" is truthy.
	eleventyConfig.addPreprocessor( 'drafts', '*', ( data ) => {

		if ( undefined === data.draft || false === data.draft ) {
			return;
		}

		if ( true !== data.draft ) {
			throw new TypeError( 'Use true or false without quotes for draft.' );
		}

		if ( 'build' === process.env.ELEVENTY_RUN_MODE ) {
			return false;
		}

		data.title = `${ data.title } (draft)`;
	} );

	// Paths inside static match the public URLs, including root-level icons.
	eleventyConfig.addPassthroughCopy( { './static/': '/' } );
	eleventyConfig.addPassthroughCopy( './content/feed/pretty-atom-feed.xsl' );

	for ( const directory of [ 'content/', 'css/', 'js/', 'md/' ] ) {
		eleventyConfig.addWatchTarget( directory );
	}

	// Collect layout assets before processing the completed page.
	eleventyConfig.addBundle( 'css', {
		toFileDirectory: 'dist',
		bundleHtmlContentFromSelector: 'style',
	} );

	eleventyConfig.addBundle( 'js', {
		toFileDirectory: 'dist',
		transforms: [
			async function ( content ) {

				if ( 'string' !== typeof content ) {
					return content;
				}

				return ( await esbuildTransform( content, {
					format: 'esm',
					minify: true,
					target: 'es2022',
				} ) ).code;
			},
		],
		bundleHtmlContentFromSelector: 'script',
	} );

	// Process the final bundle so custom media definitions are shared across component styles.
	eleventyConfig.addPlugin( ( config ) => {
		config.addTransform( 'process-inline-css', async function ( content ) {

			if (
				'string' !== typeof this.page?.outputPath ||
				false === this.page.outputPath.endsWith( '.html' ) ||
				'string' !== typeof content
			) {
				return content;
			}

			const stylePattern = /<style>([\s\S]*?)<\/style>/;
			const styleMatch = stylePattern.exec( content );

			if ( null === styleMatch ) {
				return content;
			}

			const postCSSResult = await postcss( [ postcssCustomMedia() ] ).process( styleMatch[ 1 ], {
				from: 'eleventy-inline.css',
			} );

			const purgeCSSResults = await new PurgeCSS().purge( {
				content: [
					{
						extension: 'html',
						raw: content.replace( /<style[\s\S]*?<\/style>/g, '' ),
					},
				],
				css: [
					{
						raw: postCSSResult.css,
					},
				],
				variables: false,
				safelist: {
					// Keep pseudo-state and runtime selectors missing from page markup.
					standard: [ /^:/, 'Header--mobile-active', 'Header--navigation-ready' ],
				},
			} );

			if (
				0 === purgeCSSResults.length ||
				'string' !== typeof purgeCSSResults[ 0 ].css
			) {
				return content;
			}

			const minifiedCSS = await esbuildTransform( purgeCSSResults[ 0 ].css, {
				loader: 'css',
				minify: true,
			} );

			return content.replace(
				stylePattern,
				`<style>${ minifiedCSS.code }</style>`
			);
		} );
	} );

	// Official plugins.
	eleventyConfig.addPlugin( pluginSyntaxHighlight, { preAttributes: { tabindex: 0 } } );
	eleventyConfig.addPlugin( HtmlBasePlugin );
	eleventyConfig.addPlugin( InputPathToUrlTransformPlugin );

	// Feed plugin.
	eleventyConfig.addPlugin( feedPlugin, {
		type: 'atom',
		outputPath: '/feed/feed.xml',
		stylesheet: 'pretty-atom-feed.xsl',
		collection: {
			name: 'posts',
			limit: 10,
		},
		metadata: {
			language: metadata.language,
			title: business.name,
			subtitle: business.description,
			base: metadata.url,
			author: metadata.author,
		},
	} );
	eleventyConfig.addPlugin( IdAttributePlugin );

	// Minify completed pages after other plugins have transformed their HTML.
	eleventyConfig.addPlugin( ( config ) => {
		config.addTransform( 'minify-html', function ( content ) {

			if (
				'string' !== typeof this.page?.outputPath ||
				false === this.page.outputPath.endsWith( '.html' ) ||
				'string' !== typeof content
			) {
				return content;
			}

			return minifyHtml( content, {
				collapseWhitespace: true,
				minifyCSS: false,
				minifyJS: false,
				processScripts: [ 'application/ld+json' ],
				removeComments: true,
				useShortDoctype: true,
			} );
		} );
	} );
}

export const config = {

	templateFormats: [
		'md',
		'njk',
		'html',
		'liquid',
		'11ty.js',
	],

	markdownTemplateEngine: 'njk',
	htmlTemplateEngine: 'njk',
	dir: {
		input: 'content',
		includes: '../_includes',
		data: '../_data',
		output: '_site',
	},
};

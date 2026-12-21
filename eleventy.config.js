import { globSync, statSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import {
	HtmlBasePlugin,
	IdAttributePlugin,
	RenderPlugin,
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
import { getPartials } from './partials.js';
import registerShortcodes from './shortcodes.js';

export default async function ( eleventyConfig ) {

	const business = schema.localBusiness;
	const functionsPath = 'global/functions.js';

	// Reload the helpers and config whenever the global function file changes.
	eleventyConfig.addWatchTarget( functionsPath, { resetConfig: true } );

	const functionsUrl = pathToFileURL( functionsPath );
	functionsUrl.searchParams.set( 'mtime', statSync( functionsPath ).mtimeMs );

	const { default: functions } = await import( functionsUrl );

	for ( const [ name, callback ] of Object.entries( functions ) ) {

		if ( 'function' !== typeof callback ) {
			throw new TypeError( `${ functionsPath } export ${ name } must be a function.` );
		}

		if ( name in globalThis ) {
			throw new Error( `${ functionsPath } export ${ name } conflicts with an existing global.` );
		}

		globalThis[ name ] = callback;
		eleventyConfig.addNunjucksGlobal( name, callback );

		// Release each helper before Eleventy reloads the config.
		eleventyConfig.on( 'eleventy.reset', () => {
			delete globalThis[ name ];
		} );
	}

	// Register classes before Eleventy imports pages that extend them.
	eleventyConfig.addWatchTarget( 'global/', { resetConfig: true } );

	// Load MarkdownContent first so BlogMarkdownContent can extend it.
	const markdownContentPath = 'global/MarkdownContent.js';
	const globalPaths = [ markdownContentPath ];

	for ( const path of globSync( 'global/**/*.js' ).sort() ) {

		if ( markdownContentPath !== path && functionsPath !== path ) {
			globalPaths.push( path );
		}
	}

	for ( const path of globalPaths ) {

		const url = pathToFileURL( path );
		url.searchParams.set( 'mtime', statSync( path ).mtimeMs );

		const { default: Global } = await import( url );

		if ( 'function' !== typeof Global || ! Global.name || 'default' === Global.name ) {
			throw new TypeError( `${ path } must export a named class as its default.` );
		}

		if ( Global.name in globalThis ) {
			throw new Error( `${ path } conflicts with the existing global ${ Global.name }.` );
		}

		globalThis[ Global.name ] = Global;

		// Release the name before Eleventy reloads the configuration.
		eleventyConfig.on( 'eleventy.reset', () => {
			delete globalThis[ Global.name ];
		} );
	}

	// Share one partial registry with both the page and enqueue data.
	let partialsPromise;
	const getPartialsOnce = () => partialsPromise ??= getPartials();

	eleventyConfig.addGlobalData( 'partials', getPartialsOnce );

	const enqueuePath = 'enqueue.js';
	eleventyConfig.addWatchTarget( enqueuePath, { resetConfig: true } );

	const enqueueUrl = pathToFileURL( enqueuePath );
	enqueueUrl.searchParams.set( 'mtime', statSync( enqueuePath ).mtimeMs );

	const { default: enqueue } = await import( enqueueUrl );
	eleventyConfig.addGlobalData( 'enqueue', async () => enqueue( {
		partials: await getPartialsOnce(),
	} ) );

	// Create a fresh registry for each watched build.
	eleventyConfig.on( 'eleventy.before', () => {
		partialsPromise = undefined;
	} );

	eleventyConfig.addPlugin( RenderPlugin );
	registerShortcodes( eleventyConfig );

	eleventyConfig.addWatchTarget( '_includes/partials/' );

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
		bundleHtmlContentFromSelector: 'script',
		transforms: [ minifyScript ],
	} );

	// Keep Markdown headings focusable when following a link to their ID.
	eleventyConfig.amendLibrary( 'md', markdown => {
		markdown.renderer.rules.heading_open = ( tokens, index, options, env, renderer ) => {
			tokens[ index ].attrSet( 'tabindex', '-1' );

			return renderer.renderToken( tokens, index, options );
		};
	} );

	eleventyConfig.addPlugin( pluginSyntaxHighlight, { preAttributes: { tabindex: 0 } } );
	eleventyConfig.addPlugin( HtmlBasePlugin );
	eleventyConfig.addPlugin( InputPathToUrlTransformPlugin );

	eleventyConfig.addPlugin( feedPlugin, {
		type: 'atom',
		outputPath: '/feed/feed.xml',
		stylesheet: 'pretty-atom-feed.xsl',
		collection: {
			name: 'posts',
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

	// Run after Eleventy has collected bundles and assigned heading IDs.
	eleventyConfig.addPlugin( ( config ) => {
		config.addTransform( 'finish-html', finishPage );
	} );
}

async function minifyScript( content ) {

	const result = await esbuildTransform( content, {
		format: 'esm',
		minify: true,
		target: 'es2022',
	} );

	return result.code;
}

async function finishPage( content ) {

	if ( 'string' !== typeof content || ! this.page?.outputPath?.endsWith( '.html' ) ) {
		return content;
	}

	// Base emits one combined stylesheet, so component rules can share custom media.
	const style = content.match( /<style>([\s\S]*?)<\/style>/ );

	if ( style ) {
		const css = await prepareStyles( style[ 1 ], content.replace( style[ 0 ], '' ) );
		content = content.replace( style[ 0 ], () => `<style>${ css }</style>` );
	}

	return minifyHtml( content, {
		collapseWhitespace: true,
		minifyCSS: false,
		minifyJS: false,
		processScripts: [ 'application/ld+json' ],
		removeComments: true,
		useShortDoctype: true,
	} );
}

async function prepareStyles( css, html ) {

	const expanded = await postcss( [ postcssCustomMedia() ] ).process( css, {
		from: 'eleventy-inline.css',
	} );

	const [ used ] = await new PurgeCSS().purge( {
		content: [ { extension: 'html', raw: html } ],
		css: [ { raw: expanded.css } ],
		variables: false,
		safelist: {
			// The browser adds these states after the page loads.
			standard: [ /^:/, 'Header--mobile-active', 'Header--navigation-ready' ],
		},
	} );

	const result = await esbuildTransform( used.css, {
		loader: 'css',
		minify: true,
	} );

	return result.code;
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

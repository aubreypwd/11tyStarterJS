import { isPlainObject } from '@11ty/eleventy-utils';
import { DateTime } from 'luxon';
import markdownIt from 'markdown-it';
import markdownItAnchor from 'markdown-it-anchor';
import markdownPrismJsOptions from '@11ty/eleventy-plugin-syntaxhighlight/src/markdownSyntaxHighlightOptions.js';

import { JSDOM } from 'jsdom';

const markdownLibrary = markdownIt( {
	html: true,
	breaks: true,
	linkify: true,
	highlight: markdownPrismJsOptions(),
} )
	.disable( 'code' )
	.use( markdownItAnchor );

const templateDocument = new JSDOM().window.document;

export default {

	renderPartial( data, name, options = {} ) {

		if ( false === Object.hasOwn( data.partials, name ) ) {
			throw new Error( `Unknown partial called: ${ name }` );
		}

		return data.partials[ name ].render( data, options );
	},


	deepMerge( defaults, overrides ) {

		// A list replaces the whole value, even when the new list is empty.
		if ( Array.isArray( overrides ) ) {
			return overrides.slice();
		}

		if ( Array.isArray( defaults ) ) {
			return undefined === overrides
				? defaults.slice()
				: { ...overrides };
		}

		const merged = { ...defaults, ...overrides };

		// Only nested plain objects merge. Arrays and explicit values like false replace defaults.
		for ( const key of Object.keys( overrides ?? {} ) ) {
			if ( isPlainObject( defaults[ key ] ) && isPlainObject( overrides[ key ] ) ) {
				merged[ key ] = deepMerge(
					defaults[ key ],
					overrides[ key ]
				);
			}
		}

		return merged;
	},

	dateToFormat( date, format ) {

		// Eleventy supplies dates as Date objects. Markdown shortcodes can pass ISO strings.
		const value = 'string' === typeof date
			? DateTime.fromISO( date, { zone: 'utc' } )
			: DateTime.fromJSDate( date, { zone: 'utc' } );

		if ( false === value.isValid ) {
			throw new TypeError( `Expected a valid Date or ISO date string. Received: ${ date }` );
		}

		return value.toFormat( String( format ) );
	},

	isNetlify() {
		return 'true' === process.env.NETLIFY;
	},

	isProduction() {
		return 'production' === process.env.CONTEXT;
	},

	sanitizeString( content, options = {} ) {

		content = String( content ?? '' );

		options = deepMerge(
			{
				entities: true, // Convert entities by default.
				html: true, // Keep HTML in rendered content.
				attribute: false, // Assume not for an attribute.
			},
			options
		);

		// Without HTML, leave Markdown literal unless the caller asks to strip it.
		if ( 'undefined' === typeof options.markdown ) {

			options.markdown = ( false === options.html )
				? true
				: 'inner';
		}

		if ( false === [ 'inner', 'outer', true, false ].includes( options.markdown ) ) {
			throw new TypeError( "options.markdown must be 'inner', 'outer', true or false." );
		}

		if ( false === options.html ) {

			if ( 'inner' === options.markdown || 'outer' === options.markdown ) {
				throw new TypeError( 'Markdown conversion requires HTML. Set markdown to true to keep the source or false to strip formatting.' );
			}

			// Strip tags while keeping the text inside them.
			content = sanitizeHTML( content );
		}

		if ( 'inner' === options.markdown ) {

			// Convert inline Markdown to HTML.
			content = markdown( content, { inline: true } );

		} else if ( 'outer' === options.markdown ) {

			// Keep paragraphs, headings and lists in full content blocks.
			content = markdown( content );

		} else if ( false === options.markdown ) {

			// Remove Markdown formatting.
			content = unmarkdown( content );
		}

		if ( true === options.entities ) {

			// Convert entities.
			content = sanitizeEntities( content );
		}

		if ( true === options.attribute ) {

			// Content is meant for an attribute, fix quotes.
			content = sanitizeAttribute( content );
		}

		return content;
	},

	sanitizeClassName( name ) {

		if ( 'string' !== typeof name ) {
			return '';
		}

		return sanitizeString( name, {
			entities: false,
			markdown: false,
			html: false,
		} )

			// Replace each run of spaces or other characters outside A-Z, a-z, 0-9, underscores and dashes with one dash.
			.replace( /[^a-zA-Z0-9_-]+/g, '-' )

			// Remove leading and trailing dashes, keeping internal dashes like those in Button--thin.
			.replace( /^-+|-+$/g, '' );
	},

	sanitizeHTML( content ) {

		const container = templateDocument.createElement( 'div' );

		container.innerHTML = String( content ?? '' );

		// Keep script and stylesheet source out of the visible text.
		for ( const element of container.querySelectorAll( 'script, style' ) ) {
			element.remove();
		}

		return container.textContent;
	},

	sanitizeAttribute( content, base = '"' ) {

		content = String( content ?? '' );

		if ( '"' === base ) {
			return content.replace( /"/g, '&quot;' );
		}

		if ( "'" === base ) {
			return content.replace( /'/g, '&#39;' );
		}

		throw new TypeError( 'Attribute base must be a single or double quote.' );
	},

	sanitizeEntities( content, otherEntities = {} ) {

		const entities = deepMerge(
			{
				'\u00a0': '&nbsp;',
				'\u00a1': '&iexcl;',
				'\u00a2': '&cent;',
				'\u00a3': '&pound;',
				'\u00a4': '&curren;',
				'\u00a5': '&yen;',
				'\u00a7': '&sect;',
				'\u00a9': '&copy;',
				'\u00ab': '&laquo;',
				'\u00ae': '&reg;',
				'\u00b0': '&deg;',
				'\u00b1': '&plusmn;',
				'\u00b2': '&sup2;',
				'\u00b3': '&sup3;',
				'\u00b5': '&micro;',
				'\u00b6': '&para;',
				'\u00b7': '&middot;',
				'\u00bb': '&raquo;',
				'\u00bc': '&frac14;',
				'\u00bd': '&frac12;',
				'\u00be': '&frac34;',
				'\u00bf': '&iquest;',
				'\u00d7': '&times;',
				'\u00f7': '&divide;',
				'\u2013': '&ndash;',
				'\u2014': '&mdash;',
				'\u2018': '&lsquo;',
				'\u2019': '&rsquo;',
				'\u201c': '&ldquo;',
				'\u201d': '&rdquo;',
				'\u2022': '&bull;',
				'\u2026': '&hellip;',
				'\u20ac': '&euro;',
				'\u2122': '&trade;',
			},
			otherEntities
		);

		// Keep existing entities and common ampersand operators intact.
		return String( content ?? '' ).replace(
			/(?<!&)&(?!&|=|(?:#[0-9]+|#x[0-9a-f]+|[a-z][a-z0-9]*);)|[^\u0000-\u007f]/giu,
			function ( character ) {

				if ( '&' === character ) {
					return '&amp;';
				}

				return entities[ character ] || `&#${ character.codePointAt( 0 ) };`;
			},
		);
	},

	sanitizeToDashes( value ) {

		if ( 'string' !== typeof value ) {
			return '';
		}

		let sanitized = value.replace( /<[^>]*>/g, '' );

		// Preserve percent-encoded octets while removing stray percent signs.
		sanitized = sanitized.replace( /%([a-f0-9]{2})/gi, '---$1---' );
		sanitized = sanitized.replace( /%/g, '' );
		sanitized = sanitized.replace( /---([a-f0-9]{2})---/gi, '%$1' );

		sanitized = sanitized.replace( /[^\u0000-\u007f]+/g, function ( characters ) {
			return encodeURIComponent( characters );
		} ).toLowerCase();

		return sanitized
			.replace( /&.+?;/g, '' )
			.replace( /\./g, '-' )
			.replace( /[^%a-z0-9 _-]/g, '' )
			.replace( /\s+/g, '-' )
			.replace( /-+/g, '-' )
			.replace( /^-+|-+$/g, '' );
	},

	formatPhone( telephone ) {

		if ( 'string' !== typeof telephone ) {
			return '';
		}

		// Drop a US country code only when it precedes a full ten-digit number.
		let digits = telephone.replace( /\D/g, '' );

		if ( 11 === digits.length && digits.startsWith( '1' ) ) {
			digits = digits.slice( 1 );
		}

		if ( 10 !== digits.length ) {
			return telephone;
		}

		return `(${ digits.slice( 0, 3 ) }) ${ digits.slice( 3, 6 ) }-${ digits.slice( 6 ) }`;
	},

	filterTagList( tags ) {
		return ( tags || [] ).filter( function ( tag ) {
			return false === [ 'all', 'nav', 'post', 'posts' ].includes( tag );
		} );
	},

	unmarkdown( content ) {

		const blocks = [];

		const tokens = markdownLibrary.parse(
			String( content ?? '' ).trim()
				.replace( /^\t+/gm, '' ),
			{},
		);

		for ( const token of tokens ) {

			if ( 'fence' === token.type ) {
				blocks.push( token.content.trimEnd() );
				continue;
			}

			// Inline tokens contain the readable text inside headings, paragraphs and list items.
			if ( 'inline' !== token.type ) {
				continue;
			}

			// markdown-it skips inline code when rendering plain text. Keep the words inside backticks.
			for ( const child of token.children ) {
				if ( 'code_inline' === child.type ) {
					child.type = 'text';
				}
			}

			blocks.push( markdownLibrary.renderer.renderInlineAsText(
				token.children,
				markdownLibrary.options,
				{},
			) );
		}

		// Keep line breaks between blocks and trim only the outside of the result.
		return blocks.join( '\n' ).trim();
	},

	markdown( content, options = {} ) {

		if ( true === options.inline ) {
			return markdownLibrary.renderInline( String( content ?? '' ) );
		}

		if ( false === options.tabbedIn ) {
			return markdownLibrary.render( String( content ?? '' ) );
		}

		// Ignore the tabs used to indent Markdown inside template literals.
		return markdownLibrary.render( String( content ?? '' ).trim().replace( /^\t+/gm, '' ) );
	},

	createElement( element, content, attributes = {}, options = {} ) {

		const el = templateDocument.createElement( element );

		for ( const [ name, value ] of Object.entries( attributes ) ) {
			el.setAttribute( name, value );
		}

		if ( Object.hasOwn( options, 'umami' ) ) {

			if ( 'string' !== typeof options.umami?.event ) {
				throw new TypeError( 'Umami event must be a string.' );
			}

			if ( '' === options.umami.event ) {
				throw new TypeError( 'Umami event cannot be empty.' );
			}

			if ( 'string' !== typeof options.umami.location ) {
				throw new TypeError( 'Umami location must be a string.' );
			}

			if ( '' === options.umami.location ) {
				throw new TypeError( 'Umami location cannot be empty.' );
			}

			el.setAttribute( 'data-umami-event', options.umami.event );

			for ( const [ name, value ] of Object.entries( options.umami ) ) {

				if ( 'event' === name ) {
					continue;
				}

				el.setAttribute( `data-umami-event-${ name }`, value );
			}
		}

		// Convert text entities while keeping intentional element markup.
		el.innerHTML = content;

		return el.outerHTML;
	}
};

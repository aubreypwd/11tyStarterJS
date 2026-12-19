import { Merge } from '@11ty/eleventy-utils';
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

	deepMerge( ...objects ) {
		return Merge( {}, ...objects );
	},

	dateToFormat( date, format ) {
		return DateTime.fromJSDate( date, { zone: 'utc' } ).toFormat(
			String( format )
		);
	},

	isNetlify() {
		return 'true' === process.env.NETLIFY;
	},

	isProduction() {
		return 'production' === process.env.CONTEXT;
	},

	sanitizeString( content, options = {} ) {

		options = {
			entities: true, // Convert entities by default.
			markdown: true, // true: Allow markup to bubble.
			html: true, // true: html allowed.
			attribute: false, // Assume not for an attribute.
			...options,
		};

		if ( true === options.attribute ) {

			// Sanitize for an attribute.
			content = this.sanitizeAttribute( content );
		}

		if ( false === options.html ) {

			// HTML is not allowed if it's false.
			content = this.sanitizeHTML( content );
		}

		if ( true === options.entities ) {

			// Convert entities.
			content = this.sanitizeEntities( content );
		}

		if ( false === options.markdown ) {

			// Markdown is not allowed if it's false.
			content = this.unmarkdown( content );
		}

		return content;
	},

	sanitizeHTML( content ) {

		const container = templateDocument.createElement( 'div' );

		container.innerHTML = String( content ?? '' );

		while ( container.firstElementChild ) {
			container.firstElementChild.remove();
		}

		return container.textContent;
	},

	sanitizeAttribute( content, base = '"' ) {

		if ( '"' === base ) {
			return this.sanitizeEntities( content.replace( /"/g, '&quot;' ) );
		}

		if ( "'" === base ) {
			return this.sanitizeEntities( content.replace( /'/g, '&#39;' ) );
		}

		throw new TypeError( 'Attribute base must be a single or double quote.' );
	},

	sanitizeEntities( content, otherEntities = {} ) {

		const entities = {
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
			...otherEntities,
		};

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

		// Inline tokens contain the readable text inside headings, paragraphs and list items.
		for ( const token of tokens ) {

			if ( 'inline' !== token.type ) {
				continue;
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

		el.innerHTML = content;

		return el.outerHTML;
	}
};

import { defineLocalBusiness, defineWebPage } from '@unhead/schema-org';

export default class Base {

	data() {
		return {
			eleventyComputed: {
				pageSchema( data ) {

					const schema = {
						LocalBusiness: defineLocalBusiness( {
							...data.schema.localBusiness,
							url: data.metadata.url,
						} ),
					};

					if ( false === Array.isArray( data.faq ) || 0 === data.faq.length ) {
						return schema;
					}

					// Use the visible questions and convert formatted answers to plain text.
					const questions = [];

					for ( const faq of data.faq ) {
						questions.push( {
							'@type': 'Question',
							name: faq.question,
							acceptedAnswer: {
								'@type': 'Answer',
								text: data.functions.unmarkdown( data.functions.escHtml( faq.answer ) ),
							},
						} );
					}

					schema.FAQPage = defineWebPage( {
						'@type': 'FAQPage',
						mainEntity: questions,
					} );

					return schema;
				},
			},
		};
	}

	// Negative priorities load global defaults before components.
	static styles = {
		'-8': 'css/layouts/Base/colors.css',
		'-7': 'css/layouts/Base/breakpoints.css',
		'-6': 'css/layouts/Base/responsive.css',
		'-5': 'css/layouts/Base/fonts.css',
		'-4': 'css/layouts/Base.css',
		'-3': 'css/layouts/Base/forms.css',
		'-2': 'css/layouts/Base/smoothscrolling.css',
		'-1': 'css/layouts/Base/a11y.css',
	};

	static scripts = {
		20: 'node_modules/@zachleat/heading-anchors/heading-anchors.js',
	};

	async render( data ) {

		return /* html */ `
			<!doctype html>

			<html lang="${ data.functions.escHtml( data.metadata.language ) }">
				<head>
					<title>${ data.functions.escHtml( data.title || data.schema?.localBusiness?.name ) }</title>

					<!-- Meta -->
					<meta charset="utf-8">
					<meta name="viewport" content="width=device-width, initial-scale=1.0">
					<meta name="description" content="${ data.functions.escHtml( data.description || data.schema.localBusiness.description ) }">
					${ data.robots ? /* html */ `<meta name="robots" content="${ data.functions.escHtml( data.robots ) }">` : '' }
					<link rel="canonical" href="${ data.functions.escHtml( new URL( data.page.url, data.metadata.url ).href ) }">

					<!-- Open Graph -->
					<meta property="og:title" content="${ data.functions.escHtml( data.title || data.schema.localBusiness.name ) }">
					<meta property="og:description" content="${ data.functions.escHtml( data.description || data.schema.localBusiness.description ) }">
					<meta property="og:type" content="${ data.page?.inputPath?.includes( '/blog' ) ? 'article' : 'website' }">
					<meta property="og:site_name" content="${ data.functions.escHtml( data.schema.localBusiness.name ) }">
					<meta property="og:url" content="${ data.functions.escHtml( new URL( data.page.url, data.metadata.url ).href ) }">

					<!--
						Enable after adding /img/social.webp. Update dimensions and descriptions to match the image.
						<meta property="og:image" content="${ data.functions.escHtml( new URL( '/img/social.webp', data.metadata.url ).href ) }">
						<meta property="og:image:width" content="1200">
						<meta property="og:image:height" content="630">
						<meta property="og:image:type" content="image/webp">
						<meta property="og:image:alt" content="Northline &amp; Co. Primary Business Category in Example City, EX.">
					-->

					<!-- Twitter -->
					<meta name="twitter:card" content="summary_large_image">
					<meta name="twitter:title" content="${ data.functions.escHtml( data.title || data.schema.localBusiness.name ) }">
					<meta name="twitter:description" content="${ data.functions.escHtml( data.description || data.schema.localBusiness.description ) }">

					<!--
						Enable with the Open Graph image tags above.
						<meta name="twitter:image" content="${ data.functions.escHtml( new URL( '/img/social.webp', data.metadata.url ).href ) }">
						<meta name="twitter:image:alt" content="Northline &amp; Co. Primary Business Category in Example City, EX.">
					-->

					<!-- Icons -->
					<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96">
					<link rel="icon" type="image/svg+xml" href="/favicon.svg">
					<link rel="shortcut icon" href="/favicon.ico">
					<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
					<meta name="apple-mobile-web-app-title" content="Northline & Co.">
					<link rel="manifest" href="/site.webmanifest">

					<link rel="alternate" href="/feed/feed.xml" type="application/atom+xml" title="${ data.functions.escHtml( data.schema.localBusiness.name ) }">

					<!-- Styles -->
					${ await data.functions.renderStyles( data ) }
					<style>${ this.getBundle( 'css' ) }</style>

					${ data.partials.Schema.render( data ) }
					<!-- Paste your Umami analytics script here. -->
				</head>

				<body class="Site">
					<a href="#main" id="skip-link" class="SkipLink VisuallyHidden Button">Skip to main content</a>

					<!-- Header -->
					${ data.partials.Header.render( data, data.sections?.Header ?? {} ) }

					<main id="main" class="Site__main">
						${ data.content }
					</main>

					<!-- Footer -->
					${ data.partials.Footer.render( data, data.sections?.Footer ?? {} ) }

					<!-- Scripts -->
					${ await data.functions.renderScripts( data ) }
					<script type="module" src="${ this.getBundleFileUrl( 'js' ) }"></script>
			</body>
		</html>
		`.trimStart(); // Trim the start so we get <doctype> right away.
	}
}

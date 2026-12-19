import { defineLocalBusiness, defineWebPage } from '@unhead/schema-org';

export default class Base {

	// Global defaults load before components (using 0.x numbering).
	static styles = {
		0.1: 'css/layouts/Base/colors.css',
		0.2: 'css/layouts/Base/breakpoints.css',
		0.3: 'css/layouts/Base/responsive.css',
		0.4: 'css/layouts/Base/fonts.css',
		0.5: 'css/layouts/Base/prismdiff.css',
		0.6: 'css/layouts/Base.css',
		0.7: 'css/layouts/Base/forms.css',
		0.8: 'css/layouts/Base/smoothscrolling.css',
		0.9: 'css/layouts/Base/a11y.css',
	};

	static scripts = {
		// 20: 'node_modules/@zachleat/heading-anchors/heading-anchors.js', // Enable if a layout uses the <heading-anchors> custom element.
	};

	data() {
		return {
			eleventyComputed: {

				title( data ) {

					let title = data.title?.trim() || 'Unknown title';

					// Category archives use the post tag as the category name.
					if ( data.archive?.tag ) {
						title += ` ${ data.settings.titleSeparator } ${ data.archive.tag }`;
					}

					// Each archive starts at page 1. Only later pages need a page number.
					if ( data.archive?.number > 1 ) {
						title += ` ${ data.settings.titleSeparator } Page ${ data.archive.number }`;
					}

					// Always add the standard convention to the title.
					return `${ title } ${ data.settings.titleSeparator } ${ data.schema.localBusiness.name }`;
				},

				description( data ) {
					return data.description || '';
				},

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
								text: data.functions.unmarkdown( faq.answer ),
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

	render( data ) {

		return /* html */ `
			<!doctype html>

			<html lang="${ data.functions.sanitizeString( data.metadata.language, { html: false, markdown: false, attribute: true } ) }">
				<head>
					<title>${ data.functions.sanitizeString( data.title, { html: false, markdown: false } ) }</title>

					<!-- Meta -->
					<meta charset="utf-8">
					<meta name="viewport" content="width=device-width, initial-scale=1.0">
					<meta name="description" content="${ data.functions.sanitizeString( data.description, { html: false, markdown: false, attribute: true } ) }">
					${ data.robots ? /* html */ `<meta name="robots" content="${ data.functions.sanitizeString( data.robots, { html: false, markdown: false, attribute: true } ) }">` : '' }
					<link rel="canonical" href="${ new URL( data.page.url, data.metadata.url ).href }">

					<!-- Open Graph -->
					<meta property="og:title" content="${ data.functions.sanitizeString( data.title, { html: false, markdown: false, attribute: true } ) }">
					<meta property="og:description" content="${ data.functions.sanitizeString( data.description, { html: false, markdown: false, attribute: true } ) }">
					<meta property="og:type" content="${ data.layoutSchema?.Article ? 'article' : 'website' }">
					<meta property="og:site_name" content="${ data.functions.sanitizeString( data.schema.localBusiness.name, { html: false, markdown: false, attribute: true } ) }">
					<meta property="og:url" content="${ new URL( data.page.url, data.metadata.url ).href }">

					<!--
						Enable after adding /img/social.webp. Update dimensions and descriptions to match the image.
						<meta property="og:image" content="${ new URL( '/img/social.webp', data.metadata.url ).href }">
						<meta property="og:image:width" content="1200">
						<meta property="og:image:height" content="630">
						<meta property="og:image:type" content="image/webp">
						<meta property="og:image:alt" content="Northline &amp; Co. Primary Business Category in Example City, EX.">
					-->

					<!-- Twitter -->
					<meta name="twitter:card" content="summary_large_image">
					<meta name="twitter:title" content="${ data.functions.sanitizeString( data.title, { html: false, markdown: false, attribute: true } ) }">
					<meta name="twitter:description" content="${ data.functions.sanitizeString( data.description, { html: false, markdown: false, attribute: true } ) }">

					<!--
						Enable with the Open Graph image tags above.
						<meta name="twitter:image" content="${ new URL( '/img/social.webp', data.metadata.url ).href }">
						<meta name="twitter:image:alt" content="Northline &amp; Co. Primary Business Category in Example City, EX.">
					-->

					<!-- Icons -->
					<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96">
					<link rel="icon" type="image/svg+xml" href="/favicon.svg">
					<link rel="shortcut icon" href="/favicon.ico">
					<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
					<meta name="apple-mobile-web-app-title" content="${ data.functions.sanitizeString( data.schema.localBusiness.name, { html: false, markdown: false, attribute: true } ) }">
					<link rel="manifest" href="/site.webmanifest">

					<link rel="alternate" href="/feed/feed.xml" type="application/atom+xml" title="${ data.functions.sanitizeString( data.schema.localBusiness.name, { html: false, markdown: false, attribute: true } ) }">

					<!-- Styles -->
					<style>${ data.enqueue.styles }</style>
					<style>${ this.getBundle( 'css' ) }</style>

					${ data.partials.Schema.render( data ) }
					<!-- Paste your Umami analytics script here. -->
				</head>

				<body class="Site">
					<a href="#main" id="skip-link" class="SkipLink VisuallyHidden Button">Skip to main content</a>

					<!-- Header -->
					${ data.partials.Header.render( data, data.Header ?? {} ) }

					<main id="main" class="Site__main">
						${ data.content }
					</main>

					<!-- Footer -->
					${ data.partials.Footer.render( data, data.Footer ?? {} ) }

					<!-- Scripts -->
					<script type="module">
						${ data.enqueue.scripts }
					</script>
					<script type="module" src="${ this.getBundleFileUrl( 'js' ) }"></script>
				</body>
			</html>
		`.trimStart(); // Trim the start so we get <doctype> right away.
	}
}

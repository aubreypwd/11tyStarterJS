export default class NotFound {

	data() {

		const description = 'This page could not be found. Return to Northline & Co. homepage to explore services or contact Alex Morgan.';

		return {

			layout: 'layouts/Page.11ty.js',
			title: 'Page not found',
			permalink: '404.html',
			eleventyExcludeFromCollections: true,

			description,
			robots: 'noindex, follow',

			Hero: {
				heading: 'Page not found',
				description,
				showCallsToAction: false,
			},
		};
	}

	render() {

		return /* html */ `
			<h2>Content not found.</h2>
			<p>That page is not here. Go <a href="/">home</a>.</p>
		`;
	}
}

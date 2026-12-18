export default class NotFound extends mdContent {

	data() {

		const description = 'This page could not be found. Return to Northline & Co. homepage to explore services or contact Alex Morgan.';

		return {

			layout: 'layouts/Page.11ty.js',
			title: 'Page not found',
			permalink: '404.html',
			mdContent: 'md/NotFound.md',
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
}

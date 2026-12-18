export default class NotFound extends mdContent {

	data() {

		return super.data( {

			layout: 'layouts/Page.11ty.js',
			permalink: '404.html',
			mdContent: 'md/NotFound.md',
			eleventyExcludeFromCollections: true,

			robots: 'noindex, follow',

			Hero: {
				showCallsToAction: false,
			},
		} );
	}
}

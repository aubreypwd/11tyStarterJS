export default class NotFound extends MarkdownContent {

	data() {

		return super.data( {

			layout: 'layouts/Page.11ty.js',
			eleventyExcludeFromCollections: true,

			robots: 'noindex, follow',

			Hero: {
				showCallsToAction: false,
			},
		} );
	}
}

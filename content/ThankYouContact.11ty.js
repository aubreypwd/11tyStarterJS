export default class ThankYouContact extends MarkdownContent {

	data() {
		return super.data( {

			layout: 'layouts/Page.11ty.js',
			robots: 'noindex, nofollow',

			Header: {
				showPrimaryCTA: false,
			},

			Hero: {
				showCallsToAction: false,
			},

			Contact: {
				render: false,
			},

			Testimonials: {
				render: false,
			},

			PageContent: {
				contentVariation: 'thank-you',
			},
		} );
	}
}

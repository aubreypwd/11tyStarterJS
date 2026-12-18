export default class ThankYouContact extends mdContent {

	data() {
		return super.data( {

			layout: 'layouts/Page.11ty.js',
			permalink: '/thank-you-for-contacting-us/',
			mdContent: 'md/ThankYouContact.md',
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

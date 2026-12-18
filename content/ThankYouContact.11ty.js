export default class ThankYouContact extends mdContent {

	data() {
		return {

			layout: 'layouts/Page.11ty.js',
			title: 'Thank You',
			permalink: '/thank-you-for-contacting-us/',
			mdContent: 'md/ThankYouContact.md',
			description: 'Thanks for contacting Northline & Co. Alex will be in touch shortly to hear what you’d like to discuss and answer your questions.',
			robots: 'noindex, nofollow',

			Header: {
				showPrimaryCTA: false,
			},

			Hero: {
				heading: 'Thank You',
				subheading: 'Alex will be in touch shortly.',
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
		};
	}
}

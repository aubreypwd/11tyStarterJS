export default class PrivacyPolicy extends mdContent {

	data() {

		const description = 'Learn how Northline & Co. uses information you provide when you contact us.';

		return {

			layout: 'layouts/Page.11ty.js',
			title: 'Privacy Policy',
			permalink: '/privacy-policy/',
			mdContent: 'md/PrivacyPolicy.md',
			description,

			Hero: {
				heading: 'Privacy Policy',
				description,
				showCallsToAction: false,
			},
		};
	}
}

export default class PrivacyPolicy {

	data() {

		const description = 'Learn how Northline & Co. uses information you provide when you contact us.';

		return {

			layout: 'layouts/Page.11ty.js',
			title: 'Privacy Policy',
			permalink: '/privacy-policy/',
			description,

			Hero: {
				heading: 'Privacy Policy',
				description,
				showCallsToAction: false,
			},
		};
	}

	render( data ) {
		return data.functions.printFile( 'md/PrivacyPolicy.md' );
	}
}

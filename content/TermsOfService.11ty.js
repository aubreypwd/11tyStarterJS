export default class TermsOfService extends mdContent {

	data() {

		const description = 'Read the terms for using the Northline & Co. website and sending a project inquiry.';

		return {

			layout: 'layouts/Page.11ty.js',
			title: 'Terms of Service',
			permalink: '/terms-of-service/',
			mdContent: 'md/TermsOfService.md',
			description,

			Hero: {
				heading: 'Terms of Service',
				description,
				showCallsToAction: false,
			},
		};
	}
}

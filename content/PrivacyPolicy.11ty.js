export default class PrivacyPolicy {

	data() {
		return {

			layout: 'layouts/Page.11ty.js',
			permalink: '/privacy-policy/',
			title: 'Privacy Policy',
			description: 'Learn how Northline & Co. uses information you provide when you contact us.',

			sections: {

				Hero: {
					heading: 'Privacy Policy',
					description: 'Learn how Northline & Co. uses information you provide when you contact us.',
				},
			},
		};
	}

	render( data ) {
		return data.functions.printFile( 'md/PrivacyPolicy.md', data );
	}
}

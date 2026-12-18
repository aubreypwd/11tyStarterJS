export default class TermsOfService {

	data() {
		return {

			layout: 'layouts/Page.11ty.js',
			permalink: '/terms-of-service/',
			title: 'Terms of Service',
			description: 'Read the terms for using the Northline & Co. website and sending a project inquiry.',

			sections: {

				Hero: {
					heading: 'Terms of Service',
					description: 'Read the terms for using the Northline & Co. website and sending a project inquiry.',
				},
			},
		};
	}

	render( data ) {
		return data.functions.printFile( 'md/TermsOfService.md', data );
	}
}

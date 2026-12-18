export default class TermsOfService extends mdContent {

	data() {

		return super.data( {

			layout: 'layouts/Page.11ty.js',
			mdContent: 'md/TermsOfService.md',

			Hero: {
				showCallsToAction: false,
			},
		} );
	}
}

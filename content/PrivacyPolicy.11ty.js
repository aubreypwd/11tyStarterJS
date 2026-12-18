export default class PrivacyPolicy extends mdContent {

	data() {

		return super.data( {

			layout: 'layouts/Page.11ty.js',
			mdContent: 'md/PrivacyPolicy.md',

			Hero: {
				showCallsToAction: false,
			},
		} );
	}
}

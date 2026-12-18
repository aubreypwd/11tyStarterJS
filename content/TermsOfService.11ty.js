export default class TermsOfService extends MarkdownContent {

	data() {

		return super.data( {

			layout: 'layouts/Page.11ty.js',

			Hero: {
				showCallsToAction: false,
			},
		} );
	}
}

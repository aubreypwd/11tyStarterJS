export default class mdContent {

	render( data ) {

		if ( ! data.mdContent ) {
			return '';
		}

		return this.renderFile( data.mdContent, data );
	}
}

export default class mdContent {

	render( data ) {

		if ( ! data.mdContent ) {

			// Only use mdContent if you intend your class to render an external markdown file.
			throw new Error( 'data.mdContent not set.' );
		}

		return this.renderFile( data.mdContent, data );
	}
}

import { Merge } from '@11ty/eleventy-utils';
import matter from 'gray-matter';

export default class mdContent {

	data( data = {} ) {

		if ( ! data.mdContent ) {

			// Only use mdContent if you intend your class to render an external markdown file.
			throw new Error( 'data.mdContent not set.' );
		}

		const file = matter.read( data.mdContent );

		// Save the body for render() so the front matter never appears on the page.
		this.body = file.content;

		// Merge nested fields. JavaScript wins for matching text or flags. Arrays combine.
		return Merge( {}, file.data, data );
	}

	render( data ) {
		return this.renderTemplate( this.body, 'njk,md', data );
	}
}

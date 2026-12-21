import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { Merge } from '@11ty/eleventy-utils';
import matter from 'gray-matter';

export default class MarkdownContent {

	data( data = {} ) {

		let filePath = data.mdContent;

		if ( ! filePath ) {

			const directory = this instanceof globalThis.BlogMarkdownContent ? 'md/blog' : 'md';
			filePath = `${ directory }/${ this.constructor.name }.md`;

			if ( false === existsSync( filePath ) ) {
				mkdirSync( directory, { recursive: true } );
				writeFileSync( filePath, '' );
			}
		}

		const file = matter.read( filePath );

		// Save the body for render() so the front matter never appears on the page.
		this.body = file.content;

		// Merge nested fields. JavaScript wins for matching text or flags. Arrays combine.
		return Merge( {}, file.data, data );
	}

	render( data ) {
		return this.renderTemplate( this.body, 'njk,md', data );
	}
}

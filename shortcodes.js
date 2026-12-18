export default function ( eleventyConfig ) {

	// Markdown runs through Nunjucks first. Its context holds the current page data.
	eleventyConfig.addNunjucksShortcode( 'partial', function ( name, options = {} ) {

		const data = this.ctx;

		if ( ! Object.hasOwn( data.partials, name ) ) {
			throw new Error( `Unknown partial: ${ name }` );
		}

		// Indented partial markup would otherwise become a Markdown code block.
		return data.partials[ name ].render( data, options ).trim().replace( /^\t+/gm, '' );

	} );
}

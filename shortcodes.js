export default function ( eleventyConfig ) {

	// Markdown runs through Nunjucks first. Its context holds the current page data.
	eleventyConfig.addNunjucksShortcode( 'renderPartial', function ( name, options ) {

		const data = this.ctx;

		// Indented partial markup would otherwise become a Markdown code block.
		return renderPartial( data, name, options ).trim().replace( /^\t+/gm, '' );

	} );
}

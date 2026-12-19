export default class TagLinks {

	render( data, options ) {

		const tags = data.functions.filterTagList( options.tags );

		if ( 0 === tags.length ) {
			return '';
		}

		const links = tags.map( tag => {
			return /* html */ `<a href="/blog/${ options.slugify( tag ) }/">${ data.functions.sanitizeString( tag ) }</a>`;
		} ).join( ', ' );

		return /* html */ `<p class="Hero__categories">${ 1 === tags.length ? 'Category' : 'Categories' }: ${ links }</p>`;
	}
}

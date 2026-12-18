export default class TagLinks {

	render( data, options ) {

		let markup = '';

		for ( const tag of options.tags ) {
			markup += /* html */ `<li><a href="/tags/${ options.slugify( tag ) }/">${ data.functions.escHtml( tag ) }</a></li>`;
		}

		return markup;
	}
}

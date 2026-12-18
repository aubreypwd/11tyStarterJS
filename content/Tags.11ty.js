export default class Tags {

	data() {
		return {
			layout: 'layouts/Blog.11ty.js',
			permalink: '/tags/',
			title: 'Tags',
		};
	}

	render( data ) {

		let markup = '';

		for ( const tag of data.functions.filterTagList( Object.keys( data.collections ) ).sort() ) {
			markup += /* html */ `<li><a href="/tags/${ this.slugify( tag ) }/">${ data.functions.escHtml( tag ) }</a></li>`;
		}

		if ( '' === markup ) {
			return /* html */ `<p>No tags yet.</p>`;
		}

		return /* html */ `
			<ul>
				${ markup }
			</ul>
		`;
	}
}

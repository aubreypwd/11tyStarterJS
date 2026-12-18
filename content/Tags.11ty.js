export default class Tags {

	data() {
		return {
			layout: 'layouts/Blog.11ty.js',
			permalink: '/tags/',
			title: 'Tags',
		};
	}

	render( data ) {

		const markup = data.partials.TagLinks.render( data, {
			tags: data.functions.filterTagList( Object.keys( data.collections ) ).sort(),
			slugify: this.slugify,
		} );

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

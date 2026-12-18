export default class TagPages {

	data() {
		return {
			layout: 'layouts/Blog.11ty.js',
			pagination: {
				data: 'collections',
				size: 1,
				addAllPagesToCollections: true,
				alias: 'tag',
				filter: [ 'all', 'nav', 'post', 'posts' ],
			},
			permalink( data ) {
				return `/tags/${ this.slugify( data.tag ) }/`;
			},
			eleventyComputed: {
				title( data ) {
					return `Posts tagged “${ data.tag }”`;
				},
			},
		};
	}

	render( data ) {
		return data.partials.PostList.render( data, {
			posts: data.collections[ data.tag ].toReversed(),
		} );
	}
}

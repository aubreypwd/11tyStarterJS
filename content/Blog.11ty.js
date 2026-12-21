export default class Blog {

	data() {
		return {
			layout: 'layouts/Blog.11ty.js',
			title: 'Blog',
			pagination: {
				data: 'collections.posts',
				size: 1,
				alias: 'archive',
				addAllPagesToCollections: true,

				// Eleventy calls before once to prepare the pages, then renders one archive at a time.
				before: paginateBlog,
			},
			permalink( data ) {
				return data.archive.url;
			},
		};
	}
}

function paginateBlog( posts, data ) {

	const pages = [];
	const newestFirst = posts.toReversed();

	addPages( pages, newestFirst, '/blog/' );

	// Pages can share a tag with posts. Only posts belong in a blog archive.
	for ( const tag of filterTagList( Object.keys( data.collections ) ) ) {
		const taggedPosts = newestFirst.filter( post => post.data.tags.includes( tag ) );

		if ( taggedPosts.length ) {
			addPages( pages, taggedPosts, `/blog/${ this.slugify( tag ) }/`, tag );
		}
	}

	return pages;
}

function addPages( pages, posts, url, tag ) {

	const size = 5;
	const count = Math.max( 1, Math.ceil( posts.length / size ) );

	for ( let number = 1; number <= count; number++ ) {

		const start = ( number - 1 ) * size;

		pages.push( {
			tag,
			number,
			posts: posts.slice( start, start + size ),
			url: 1 === number ? url : `${ url }page/${ number }/`,
			previous: number > 1 ? pages.at( -1 ).url : '',
			next: number < count ? `${ url }page/${ number + 1 }/` : '',
		} );
	}
}

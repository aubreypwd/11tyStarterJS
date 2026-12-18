export default class Blog {

	data() {
		return {
			layout: 'layouts/Blog.11ty.js',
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

	render( data ) {

		if ( 0 === data.archive.posts.length ) {
			return /* html */ `<p>No posts yet.</p>`;
		}

		let markup = '';

		for ( const post of data.archive.posts ) {
			markup += /* html */ `
				<article class="Blog__post">
					<h2>
						<a href="${ post.url }">${ data.functions.escHtml( post.data.Hero.heading ) }</a>
					</h2>

					${ data.partials.PostDate.render( data, { date: post.date } ) }

					${ post.content }
				</article>
			`;
		}

		return markup + data.partials.PostNavigation.render( data, {
			previous: data.archive.previous,
			next: data.archive.next,
			label: 'page',
		} );
	}
}

function paginateBlog( posts, data ) {

	const pages = [];

	addPages( pages, posts.toReversed(), '/blog/' );

	// Eleventy already groups posts by tag. Each category starts at page one.
	for ( const tag of data.functions.filterTagList( Object.keys( data.collections ) ) ) {
		addPages( pages, data.collections[ tag ].toReversed(), `/blog/${ this.slugify( tag ) }/`, tag );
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

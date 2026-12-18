export default class Blog {

	data() {
		return {
			layout: 'layouts/Blog.11ty.js',
			pagination: {
				data: 'collections.posts',
				size: 10,
				reverse: true,
				generatePageOnEmptyData: true,
				addAllPagesToCollections: true,
			},
			permalink( data ) {
				return 0 === data.pagination.pageNumber
					? '/blog/'
					: `/blog/page/${ data.pagination.pageNumber + 1 }/`;
			},
		};
	}

	render( data ) {

		if ( 0 === data.pagination.items.length ) {
			return /* html */ `<p>No posts yet.</p>`;
		}

		let markup = '';

		// Use the rendered Markdown without repeating the individual post layout.
		for ( const post of data.pagination.items ) {
			markup += /* html */ `
				<article class="Blog__post">
					<h2>
						<a href="${ data.functions.escHtml( post.url ) }">${ data.functions.escHtml( post.data.title ) }</a>
					</h2>

					${ data.partials.PostDate.render( data, { date: post.date } ) }

					${ post.content }
				</article>
			`;
		}

		const { previous, next } = data.pagination.href;

		if ( ! previous && ! next ) {
			return markup;
		}

		return /* html */ `
			${ markup }

			<nav class="PostNavigation" aria-label="Blog pages">
				${ previous ? /* html */ `<a href="${ previous }">← Previous page</a>` : '' }
				${ next ? /* html */ `<a href="${ next }">Next page →</a>` : '' }
			</nav>
		`;
	}
}

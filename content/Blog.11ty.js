export default class Blog {

	data() {
		return {
			layout: 'layouts/Blog.11ty.js',
			eleventyComputed: {
				title( data ) {
					return 0 === data.pagination.pageNumber
						? 'Blog'
						: `Blog – Page ${ data.pagination.pageNumber + 1 }`;
				},
			},
			pagination: {
				data: 'collections.posts',
				size: 3,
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

		const { previous, next } = data.pagination.href;

		return /* html */ `
			${ data.partials.PostList.render( data, { posts: data.pagination.items } ) }

			${ previous || next ? /* html */ `
				<nav class="PostNavigation" aria-label="Blog pages">
					${ previous ? /* html */ `<a href="${ previous }">← Previous page</a>` : '' }
					${ next ? /* html */ `<a href="${ next }">Next page →</a>` : '' }
				</nav>
			` : '' }
		`;
	}
}

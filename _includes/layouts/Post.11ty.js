import { defineArticle } from '@unhead/schema-org';

export default class Post {

	data() {
		return {
			layout: 'layouts/Blog.11ty.js',
			eleventyComputed: {

				layoutSchema( data ) {
					return {

						Article: defineArticle( {
							headline: data.title ?? '',
							description: data.description ?? data.title ?? '',
							author: {
								name: data.author?.name ?? data.metadata.author.name ?? '',
								url: data.author?.url ?? data.metadata.author.url ?? '',
							},
							datePublished: data.date ?? data.page?.date ?? '',
							dateModified: data.date ?? data.page?.date ?? '',
						} ),
					};
				},
			},
		};
	}

	render( data ) {

		return /* html */ `

			<ul class="PostMetadata">
				<li>
					${ data.partials.PostDate.render( data, { date: data.page.date, format: 'LLLL dd, yyyy' } ) }
				</li>

				${ data.partials.TagLinks.render( data, {
					tags: data.functions.filterTagList( data.tags || [] ),
					slugify: this.slugify,
				} ) }
			</ul>

			${ data.content }

			${ this.renderPreviousNextLinks( data ) }
		`;
	}

	renderPreviousNextLinks( data ) {

		// Eleventy keeps the collection in chronological order, oldest first.
		const posts = data.collections.posts;
		const index = posts.findIndex( post => post.url === data.page.url );

		if ( index < 0 || posts.length < 2 ) {
			return '';
		}

		let markup = '';

		if ( index > 0 ) {
			markup += /* html */ `<a rel="prev" href="${ data.functions.escHtml( posts[ index - 1 ].url ) }">← Previous post</a>`;
		}

		if ( index < posts.length - 1 ) {
			markup += /* html */ `<a rel="next" href="${ data.functions.escHtml( posts[ index + 1 ].url ) }">Next post →</a>`;
		}

		return /* html */ `
			<nav class="PostNavigation" aria-label="Related posts">
				${ markup }
			</nav>
		`;
	}
}

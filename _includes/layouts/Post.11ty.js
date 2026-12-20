import { defineArticle } from '@unhead/schema-org';

export default class Post {

	static styles = {
		20: 'css/layouts/Post.css',
	};

	data() {
		return {
			layout: 'layouts/Base.11ty.js',
			eleventyComputed: {

				Hero( data ) {

					// Base has already appended the business name to the browser title.
					const suffix = ` ${ data.settings.titleSeparator } ${ data.schema.localBusiness.name }`;

					return deepMerge(
						{
							heading: data.title.endsWith( suffix )
								? data.title.slice( 0, -suffix.length )
								: data.title,
							description: data.description,
						},
						data.Hero
					);
				},

				layoutSchema( data ) {
					return {

						Article: defineArticle( {
							headline: data.Hero.heading ?? '',
							description: data.description ?? data.title ?? '',
							author: {
								name: data.author?.name ?? data.metadata.author.name ?? '',
								url: data.author?.url ?? data.metadata.author.url ?? '',
							},
							datePublished: data.page.date,
							dateModified: data.page.date,
						} ),
					};
				},
			},
		};
	}

	render( data ) {

		return /* html */ `
			${ renderPartial( data, 'Hero', deepMerge(
				{
					variation: 'blog',
					date: data.page.date,
					categories: renderPartial( data, 'TagLinks', {
						tags: data.tags,
						slugify: this.slugify,
					} ),
				},
				data.Hero
			) ) }

			${ renderPartial( data, 'Section', {
				sectionName: 'Post',
				content: renderPartial( data, 'Content', {
					renderMarkdown: false,
					content: /* html */ `
						${ data.content }

						${ this.renderPreviousNextLinks( data ) }
					`,
				} ),
			} ) }

			${ renderPartial( data, 'About' ) }
			${ renderPartial( data, 'Contact' ) }
		`;
	}

	renderPreviousNextLinks( data ) {

		// Eleventy keeps the collection in chronological order, oldest first.
		const posts = data.collections.posts;
		const index = posts.findIndex( post => post.url === data.page.url );

		if ( index < 0 || posts.length < 2 ) {
			return '';
		}

		return renderPartial( data, 'PostNavigation', {
			previous: posts[ index - 1 ]?.url,
			next: posts[ index + 1 ]?.url,
			label: 'post',
		} );
	}
}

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

					return {
						heading: data.title.endsWith( suffix )
							? data.title.slice( 0, -suffix.length )
							: data.title,
						description: data.description,
						...data.Hero,
					};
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
			${ data.partials.Hero.render( data, {
				variation: 'blog',
				date: data.page.date,
				categories: data.partials.TagLinks.render( data, {
					tags: data.tags,
					slugify: this.slugify,
				} ),
				...data.Hero,
			} ) }

			${ data.partials.Section.render( data, {
				sectionName: 'Post',
				content: data.partials.Content.render( data, {
					renderMarkdown: false,
					content: /* html */ `
						${ data.content }

						${ this.renderPreviousNextLinks( data ) }
					`,
				} ),
			} ) }

			${ data.partials.About.render( data ) }
			${ data.partials.Contact.render( data ) }
		`;
	}

	renderPreviousNextLinks( data ) {

		// Eleventy keeps the collection in chronological order, oldest first.
		const posts = data.collections.posts;
		const index = posts.findIndex( post => post.url === data.page.url );

		if ( index < 0 || posts.length < 2 ) {
			return '';
		}

		return data.partials.PostNavigation.render( data, {
			previous: posts[ index - 1 ]?.url,
			next: posts[ index + 1 ]?.url,
			label: 'post',
		} );
	}
}

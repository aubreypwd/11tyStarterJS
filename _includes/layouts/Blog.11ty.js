export default class Blog {

	static styles = {
		20: 'css/layouts/Blog.css',
	};

	data() {
		return {
			layout: 'layouts/Base.11ty.js',
		};
	}

	render( data ) {

		return /* html */ `
			${ renderPartial( data, 'Hero', deepMerge(
				{
					heading: data.archive.tag
						? `Blog ${ data.settings.titleSeparator } ${ data.archive.tag }`
						: 'Blog',
					showCallsToAction: false,
				},
				data.Hero
			) ) }

			${ renderPartial( data, 'Section', {
				sectionName: 'Blog',
				content: renderPartial( data, 'Content', {
					renderMarkdown: false,
					content: data.content + this.renderPosts( data ),
				} ),
			} ) }

			${ renderPartial( data, 'About' ) }
			${ renderPartial( data, 'Contact' ) }
		`;
	}

	renderPosts( data ) {

		if ( 0 === data.archive.posts.length ) {
			return /* html */ `<p>No posts yet.</p>`;
		}

		let markup = '';

		for ( const post of data.archive.posts ) {
			markup += /* html */ `
				<article class="Blog__post">
					<h2>
						<a href="${ post.url }">${ sanitizeString( post.data.Hero.heading ) }</a>
					</h2>

					${ renderPartial( data, 'PostDate', { date: post.date } ) }

					${ post.content }
				</article>
			`;
		}

		return markup + renderPartial( data, 'PostNavigation', {
			previous: data.archive.previous,
			next: data.archive.next,
			label: 'page',
		} );
	}
}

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
			${ data.partials.Hero.render( data, {
				heading: data.archive.tag
					? `Blog ${ data.settings.titleSeparator } ${ data.archive.tag }`
					: 'Blog',
				showCallsToAction: false,
				...data.Hero,
			} ) }

			${ data.partials.Section.render( data, {
				sectionName: 'Blog',
				content: data.partials.Content.render( data, {
					renderMarkdown: false,
					content: data.content + this.renderPosts( data ),
				} ),
			} ) }

			${ data.partials.About.render( data ) }
			${ data.partials.Contact.render( data ) }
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
						<a href="${ post.url }">${ data.functions.sanitizeString( post.data.Hero.heading ) }</a>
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

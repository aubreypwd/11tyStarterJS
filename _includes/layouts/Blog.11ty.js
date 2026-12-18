export default class Blog {

	static styles = {
		20: 'css/layouts/Base/posts.css',
	};

	data() {
		return {
			layout: 'layouts/Base.11ty.js',
			title: 'Blog',
		};
	}

	render( data ) {

		// Eleventy has already rendered Markdown posts and the archive templates.
		return /* html */ `
			${ data.partials.Section.render( data, {
				sectionName: 'Blog',
				content: data.partials.Content.render( data, {
					renderMarkdown: false,
					content: /* html */ `
						<h1 class="Blog__title">${ data.functions.escHtml( data.title ) }</h1>

						${ data.content }

						<nav class="Blog__links" aria-label="Blog">
							<a href="/blog/">All posts</a>
							<a href="/tags/">Tags</a>
							<a href="/feed/feed.xml">Atom feed</a>
						</nav>
					`,
				} ),
			} ) }

			${ data.partials.About.render( data ) }
			${ data.partials.Contact.render( data ) }
		`;
	}
}

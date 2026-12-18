export default class PostList {

	static styles = {
		10: 'css/partials/components/PostList.css',
	};

	render( data, options = {} ) {

		if ( false === Array.isArray( options.posts ) || 0 === options.posts.length ) {
			return /* html */ `<p>No posts yet.</p>`;
		}

		let markup = '';

		for ( const post of options.posts ) {
			markup += /* html */ `
				<li class="PostList__item">
					<a class="PostList__link" href="${ data.functions.escHtml( post.url ) }">${ data.functions.escHtml( post.data.title ) }</a>

					<time datetime="${ data.functions.dateToFormat( post.date, 'yyyy-LL-dd' ) }">
						${ data.functions.dateToFormat( post.date, 'LLLL d, yyyy' ) }
					</time>
				</li>
			`;
		}

		return /* html */ `
			<ol class="PostList" reversed style="--post-count: ${ options.posts.length + 1 }">
				${ markup }
			</ol>
		`;
	}
}

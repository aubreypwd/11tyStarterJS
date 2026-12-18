export default class PostNavigation {

	static styles = {
		10: 'css/partials/components/PostNavigation.css',
	};

	render( data, options ) {

		if ( ! options.previous && ! options.next ) {
			return '';
		}

		return /* html */ `
			<nav class="PostNavigation" aria-label="Blog ${ options.label }s">
				${ options.previous
					? /* html */ `<a class="Button" rel="prev" href="${ options.previous }">← Previous ${ options.label }</a>`
					: '' }

				${ options.next
					? /* html */ `<a class="Button" rel="next" href="${ options.next }">Next ${ options.label } →</a>`
					: '' }
			</nav>
		`;
	}
}

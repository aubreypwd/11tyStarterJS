export default class Content {

	static styles = {
		10: 'css/partials/components/Content.css',
	};

	render( data, options = {} ) {

		options = {
			content: '',
			aside: false,
			renderMarkdown: true,
			contentVariation: 'default',
			...options,
		};

		return /* html */ `

			<div class="Content ${ options.contentVariation === 'default' ? '' : `Content--variation-${ options.contentVariation }` }
				${ 'string' === typeof options.aside ? 'Content--has-aside' : '' }">
				<article class="Content__container-content">

					<div class="Content__apply">
						${ options.renderMarkdown ? data.functions.markdown( options.content ) : options.content }
					</div>

					${ this.renderAside( options ) }
				</article>
			</div>
		`;
	}

	renderAside( options ) {

		if ( 'string' !== typeof options.aside ) {
			return ``; // No aside.
		}

		return /* html */ `
			<aside class="Content__aside">
				${ options.aside }
			</aside>
		`;
	}
}

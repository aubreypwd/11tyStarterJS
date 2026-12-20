export default class Content {

	static styles = {
		10: 'css/partials/components/Content.css',
	};

	render( data, options = {} ) {

		options = deepMerge(
			{
				content: '',
				aside: false,
				renderMarkdown: true,
				contentVariation: 'default',
			},
			options
		);

		const variation = sanitizeClassName( options.contentVariation ) || 'default';

		return /* html */ `

			<div class="Content ${ variation === 'default' ? '' : `Content--variation-${ variation }` }
				${ 'string' === typeof options.aside ? 'Content--has-aside' : '' }">
				<article class="Content__container-content">

					<div class="Content__apply">
						${ options.renderMarkdown
							? sanitizeString( options.content, { markdown: 'outer' } )
							: options.content }
					</div>

					${ this.renderAside( data, options ) }
				</article>
			</div>
		`;
	}

	renderAside( data, options ) {

		if ( 'string' !== typeof options.aside ) {
			return ``; // No aside.
		}

		return /* html */ `
			<aside class="Content__aside">
				${ sanitizeString( options.aside ) }
			</aside>
		`;
	}
}

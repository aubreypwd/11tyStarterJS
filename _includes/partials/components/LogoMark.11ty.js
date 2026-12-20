export default class LogoMark {

	static styles = {
		10: 'css/partials/components/LogoMark.css',
	};

	render( data, options = {} ) {

		options = deepMerge(
			{
				variation: 'default',
			},
			options
		);

		return /* html */ `
			<a href="/" title="Home" class="LogoMark" aria-label="${ sanitizeString( `${ data.schema.localBusiness.name } home`, { html: false, markdown: false, attribute: true } ) }">
				${ renderPartial( data, 'Image', {
					class: 'LogoMark__image',
					src: 'alternate' === options.variation
						? 'https://placehold.co/320x100?text=Northline+%26+Co.'
						: 'https://placehold.co/320x100?text=Northline+%26+Co.',
					alt: data.schema.localBusiness.name,
					width: 320,
					height: 100,
					loading: false,
				} ) }
			</a>
		`;
	}
}

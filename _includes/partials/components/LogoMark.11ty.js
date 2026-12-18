export default class LogoMark {

	static styles = {
		10: 'css/partials/components/LogoMark.css',
	};

	render( data, options = {} ) {

		options = {
			variation: 'default',
			...options,
		};

		return /* html */ `
			<a href="/" title="Home" class="LogoMark" aria-label="${ data.functions.escHtml( data.schema.localBusiness.name ) } home">
				${ data.partials.Image.render( data, {
					class: 'LogoMark__image',
					src: 'alternate' === options.variation
						? 'https://placehold.co/320x100/f5f9ff/173d69?text=Northline+%26+Co.'
						: 'https://placehold.co/320x100/173d69/f5f9ff?text=Northline+%26+Co.',
					alt: data.schema.localBusiness.name,
					width: 320,
					height: 100,
					loading: false,
				} ) }
			</a>
		`;
	}
}

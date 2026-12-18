export default class NavigationLinks {

	render( data, options = {} ) {

		let markup = '';

		for ( const [ label, href ] of Object.entries( {
			Home: '/',
			'About Alex': '#about',
			Services: '/#services',
			Blog: '/blog/',
		} ) ) {
			markup += this.renderItem(
				data,
				options,
				{
					content: label,
					attributes: {
						class: `NavigationItem__link ${ options.linkClassName ?? '' }`,
						href,
					},
					umami: {
						event: data.events.navigation,
						location: options.analyticsLocation,
						context: label,
					},
				},
			);
		}

		for ( const link of Object.values( options.additionalLinks ?? {} ) ) {
			markup += this.renderItem( data, options, link );
		}

		return markup;
	}

	renderItem( data, options, link ) {
		return /* html */ `
			<li class="NavigationItem ${ options.itemClassName ?? '' }">
				${ data.partials.Link.render( data, link ) }
			</li>
		`;
	}
}

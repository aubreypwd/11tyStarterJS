export default class NavigationLinks {

	render( data, options = {} ) {

		const links = {
			Home: '/',
			'About Alex': '#about',
			Services: '/#services',
			Blog: '/blog/',
			...options.additionalLinks,
		};

		let markup = '';

		for ( const [ label, href ] of Object.entries( links ) ) {
			markup += /* html */ `
				<li class="NavigationItem ${ options.itemClassName ?? '' }">
					${ data.partials.Link.render( data, {
						content: data.functions.escHtml( label ),
						attributes: {
							class: `NavigationItem__link ${ options.linkClassName ?? '' }`,
							href,
						},
						umami: {
							event: data.events.navigation,
							location: options.analyticsLocation,
							context: label,
						},
					} ) }
				</li>
			`;
		}

		return markup;
	}
}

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
				<li class="NavigationItem ${ data.functions.sanitizeClassName( options.itemClassName ) }">
					${ data.partials.Link.render( data, {
						content: label,
						attributes: {
							class: `NavigationItem__link ${ data.functions.sanitizeClassName( options.linkClassName ) }`,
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

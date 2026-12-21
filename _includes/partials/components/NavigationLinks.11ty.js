export default class NavigationLinks {

	render( data, options = {} ) {

		const links = deepMerge(
			{
				Home: '/',
				'About Alex': '#about',
				Services: '/#services',
				Blog: '/blog/',
			},
			options.additionalLinks
		);

		let markup = '';

		for ( const [ label, href ] of Object.entries( links ) ) {
			markup += /* html */ `
				<li class="NavigationItem ${ sanitizeClassName( options.itemClassName ) }">
					${ renderPartial( data, 'Link', {
						content: label,
						attributes: {
							class: `NavigationItem__link ${ sanitizeClassName( options.linkClassName ) }`,
							href,
						},
						umami: {
							event: data.events.navigation,
							location: options.analyticsLocation ?? 'Unknown',
							context: label,
						},
					} ) }
				</li>
			`;
		}

		return markup;
	}
}

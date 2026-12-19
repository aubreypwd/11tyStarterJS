export default class PrimaryCTA {

	render( data, options = {} ) {
		return data.partials.Link.render( data, {
			content: options.label ?? 'Book Now',
			attributes: {
				class: `Button PrimaryCTA ${ data.functions.sanitizeClassName( options.className ) }`.trim(),
				href: '#contact',
			},
			umami: {
				event: data.events.bookNowCTA,
				location: options.analyticsLocation ?? 'Unknown',
			},
		} );
	}
}

export default class PrimaryCTA {

	render( data, options = {} ) {
		return renderPartial( data, 'Link', {
			content: options.label ?? 'Book Now',
			attributes: {
				class: `Button PrimaryCTA ${ sanitizeClassName( options.className ) }`.trim(),
				href: '#contact',
			},
			umami: {
				event: data.events.bookNowCTA,
				location: options.analyticsLocation ?? 'Unknown',
			},
		} );
	}
}

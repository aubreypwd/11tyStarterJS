export default class SecondaryCTA {

	render( data, options = {} ) {

		const phone = data.functions.formatPhone( data.schema.localBusiness.telephone );

		return data.partials.Link.render( data, {
			content: phone,
			attributes: {
				href: `tel:${ data.schema.localBusiness.telephone }`,
				title: `Call ${ phone }`,
				class: `SecondaryCTA Button ${ data.functions.sanitizeClassName( options.className ) }`.trim(),
			},
			umami: {
				event: data.events.callButton,
				location: options.analyticsLocation ?? 'Unknown',
			},
		} );
	}
}

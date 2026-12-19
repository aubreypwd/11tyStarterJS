export default class Link {

	render( data, options = {} ) {

		const attributes = { ...options.attributes };

		// Only an exact page link is current. Section and query links have different destinations.
		if (
			'string' === typeof attributes.href
				&& attributes.href.startsWith( '/' )
				&& false === /[?#]/.test( attributes.href )
				&& attributes.href === data.page?.url
		) {
			attributes[ 'aria-current' ] = 'page';
		}

		if ( options.umami && ! options.umami.event ) {
			options = { ...options, umami: { ...options.umami, event: 'Link' } };
		}

		return data.functions.createElement(
			'a',
			data.functions.sanitizeString( options.content ),
			attributes,
			options,
		);
	}
}

export default class Link {

	render( data, options = {} ) {

		options = {
			attributes: {},
			...options,
		};

		// Mark the current page for screen readers. Queries and fragments point to more specific destinations.
		if (
			'string' === typeof options.attributes.href
				&& options.attributes.href.startsWith( '/' )
				&& false === /[?#]/.test( options.attributes.href )
				&& options.attributes.href === data.page?.url
		) {

			options.attributes = {
				...options.attributes,
				'aria-current': 'page',
			};
		}

		if ( options.hasOwnProperty( 'umami' ) ) {

			// Set default event.
			options.umami.event = options.umami.event || 'Link';
		}

		return data.functions.createElement(
			'a',
			options.content,
			options.attributes,
			options,
		);
	}
}

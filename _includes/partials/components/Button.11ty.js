export default class Button {

	static styles = {
		0: 'css/partials/components/Button.css',
	};

	render( data, options = {} ) {

		options = {
			attributes: {},
			...options,
		};

		if ( options.hasOwnProperty( 'umami' ) ) {

			// Set default event.
			options.umami.event = options.umami.event || 'Button';
		}

		// Always add the Button class.
		options.attributes.class = `Button ${ options.attributes.class ?? '' }`;

		return data.functions.createElement(
			'button',
			options.content,
			options.attributes,
			options,
		);
	}
}

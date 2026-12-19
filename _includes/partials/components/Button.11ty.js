export default class Button {

	static styles = {
		0: 'css/partials/components/Button.css',
	};

	render( data, options = {} ) {

		// Callers can reuse their original attributes across multiple buttons.
		const attributes = { ...options.attributes };
		attributes.class = `Button ${ attributes.class ?? '' }`.trim();

		if ( options.umami && ! options.umami.event ) {
			options = { ...options, umami: { ...options.umami, event: 'Button' } };
		}

		return createElement(
			'button',
			sanitizeString( options.content ),
			attributes,
			options,
		);
	}
}

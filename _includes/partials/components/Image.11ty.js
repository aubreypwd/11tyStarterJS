export default class Image {

	render( data, options = {} ) {

		if ( 'string' !== typeof options?.src || '' === options.src.trim() ) {
			throw new TypeError( 'Image requires a non-empty src.' );
		}

		// An explicit empty alt tells screen readers to skip a decorative image.
		if ( 'string' !== typeof options.alt ) {
			throw new TypeError( `Image ${ options.src } requires alt text. Use an empty string for decorative images.` );
		}

		options = {
			loading: 'lazy',
			decoding: 'async',
			...options,
		};

		const attributes = {
			src: options.src,
			alt: options.alt,
		};

		// Only pass image attributes to the DOM. False leaves the browser in control.
		for ( const name of [ 'class', 'width', 'height', 'loading', 'decoding', 'srcset', 'sizes', 'fetchpriority' ] ) {

			const value = options[ name ];

			if ( 'number' !== typeof value && 'string' !== typeof value ) {
				continue;
			}

			if ( '' === value ) {
				continue;
			}

			attributes[ name ] = 'class' === name ? data.functions.sanitizeClassName( value ) : value;
		}

		return data.functions.createElement(
			'img',
			'',
			attributes,
		);
	}
}

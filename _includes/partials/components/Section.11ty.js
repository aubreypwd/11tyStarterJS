export default class Section {

	static styles = {
		1: 'css/partials/components/Section.css',
	};

	render( data, options = {} ) {

		options = deepMerge(
			{
				content: '',
			},
			options
		);

		const sectionName = sanitizeClassName( options.sectionName );

		if ( '' === sectionName ) {
			throw new TypeError( 'options.sectionName must contain a valid class name.' );
		}

		if ( 'string' !== typeof options.content ) {
			throw new TypeError( 'options.content must be an HTML string.' );
		}

		return /* html */ `

			<${ options.sectionElement?.tag ?? 'section' } id="${ sanitizeToDashes( sectionName ) }"
				class="
					Section
					${ sectionName }
					${ sanitizeClassName( options.className ) }
				">
					<${ options.contentElement?.tag ?? 'div' } class="
						Section__content
						${ sanitizeClassName( options.contentElement?.className ) }
					">
						${ options.content }
					</${ options.contentElement?.tag ?? 'div' }>
			</${ options.sectionElement?.tag ?? 'section' }>
		`;
	}
}

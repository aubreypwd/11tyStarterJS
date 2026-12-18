export default class Section {

	static styles = {
		1: 'css/partials/components/Section.css',
	};

	render( data, options = {} ) {

		options = {
			content: '',
			...options,
		};

		if ( 'string' !== typeof options.sectionName || '' === options.sectionName.trim() ) {
			throw new TypeError( 'options.sectionName must be a non-empty string.' );
		}

		if ( 'string' !== typeof options.content ) {
			throw new TypeError( 'options.content must be an HTML string.' );
		}

		return /* html */ `

			<${ options.sectionElement?.tag ?? 'section' } id="${ data.functions.escStringToDashes( options.sectionName ) }"
				class="
					Section
					${ options.sectionName }
					${ options.className ?? '' }
				">
					<${ options.contentElement?.tag ?? 'div' } class="
						Section__content
						${ options.contentElement?.className ?? '' }
					">
						${ options.content }
					</${ options.contentElement?.tag ?? 'div' }>
			</${ options.sectionElement?.tag ?? 'section' }>
		`;
	}
}

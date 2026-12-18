export default class Services {

	render( data, options = {} ) {

		if ( false === options.render ) {
			return '';
		}

		return data.partials.Section.render( data, {
			sectionName: options.sectionName ?? 'Category__section',
			content: data.partials.Content.render( data, {
				contentVariation: options.contentVariation ?? 'category',
				renderMarkdown: options.renderMarkdown ?? false,
				content: this.renderServicesContent( data, options ),
			} ),
		} );
	}

	renderServicesContent( data, options ) {

		return /* html */ `

			${ data.partials.SectionHeader.render( data, {
				sectionName: 'Category',
				...options.sectionHeader,
			} ) }

			${ this.renderServices( data, options ) }
		`;
	}

	renderServices( data, options ) {

		let markup = ``;

		for ( const service of options.items ?? [] ) {

			const cta = data.partials.Link.render( data, {
				content: 'Learn More',
				umami: {
					event: data.events.bookNowCTA,
					location: 'Category Content',
					context: service.heading,
				},
				attributes: {
					href: service.url ?? '#contact',
					class: options.textOnly
						? 'CTALink'
						: 'Button Button--variation-orange Button--thin',
				},
			} );

			const content = `
				## ${ service.heading }

				${ service.content }

				${ cta }
			`;

			// Text-only services use the same Markdown without a photo wrapper.
			if ( 'undefined' === typeof service.image ) {
				markup += data.functions.markdown( content );
				continue;
			}

			markup += data.partials.ContentPhoto.render( data, {
				image: service.image,
				alt: service.alt,
				reverse: service.reverse,
				content,
			} );
		}

		if ( options.textOnly ) {

			return /* html */ `
				<div class="Content__apply">
					${ markup }
				</div>
			`;
		}

		return markup;
	}
}

export default class Services {

	render( data, options = {} ) {

		if ( false === options.render ) {
			return '';
		}

		return renderPartial( data, 'Section', {
			sectionName: options.sectionName ?? 'Category__section',
			content: renderPartial( data, 'Content', {
				contentVariation: options.contentVariation ?? 'category',
				renderMarkdown: options.renderMarkdown ?? false,
				content: this.renderServicesContent( data, options ),
			} ),
		} );
	}

	renderServicesContent( data, options ) {

		return /* html */ `

			${ renderPartial( data, 'SectionHeader', deepMerge(
				{
					sectionName: 'Category',
				},
				options.sectionHeader
			) ) }

			${ this.renderServices( data, options ) }
		`;
	}

	renderServices( data, options ) {

		let markup = ``;

		for ( const service of options.items ?? [] ) {

			const cta = renderPartial( data, 'Link', {
				content: 'Learn More',
				umami: {
					event: data.events.bookNowCTA,
					location: 'Category Content',
					context: service.heading,
				},
				attributes: {
					href: service.url ?? '#contact',
					class: options.textOnly
						? ''
						: 'Button Button--thin',
				},
			} );

			const content = `
				## ${ service.heading }

				${ service.content }

				${ cta }
			`;

			// Text-only services use the same Markdown without a photo wrapper.
			if ( 'undefined' === typeof service.image ) {
				markup += sanitizeString( content, { markdown: 'outer' } );
				continue;
			}

			markup += renderPartial( data, 'ContentPhoto', {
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

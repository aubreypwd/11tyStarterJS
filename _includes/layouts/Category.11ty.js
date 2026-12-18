export default class Category {

	data() {
		return {
			layout: 'layouts/Base.11ty.js',
			eleventyComputed: {

				title( data ) {

					if ( 'home' === data.Category?.layoutVariation ) {
						return `${ data.schema.localBusiness.name } ${ data.settings.titleSeparator } ${ data.schema.localBusiness.address.addressLocality }, ${ data.schema.localBusiness.address.addressRegion }`;
					}

					return `${ data.Category?.name ?? 'Unknown Category' } in ${ data.schema.localBusiness.address.addressLocality }, ${ data.schema.localBusiness.address.addressRegion } ${ data.settings.titleSeparator } ${ data.schema.localBusiness.name }`;
				},

				description( data ) {

					if ( 'undefined' === typeof data.description || ! data.description.length ) {
						throw new TypeError( 'No description set.' );
					}

					return data.description;
				}
			}
		};
	}

	render( data ) {

		// The homepage introduces Alex before services. Category pages lead with services.
		const home = 'home' === data.Category?.layoutVariation;
		const services = this.renderServicesSection( data, data.sections?.Services ?? {} );

		return /* html */ `
			${ data.partials.Hero.render( data, {
				...data.sections?.Hero,
				heading: data.sections?.Hero?.heading || data.Category?.name || 'Unknown Category',
			} ) }

			${ false === data.sections?.Hero?.render
				? ''
				: data.partials.TrustBar.render( data, data.sections?.TrustBar ?? {} ) }

			${ home ? '' : services }

			${ data.partials.About.render( data, data.sections?.About ?? {} ) }
			${ data.partials.Testimonials.render( data, data.sections?.Testimonials ?? {} ) }

			${ home ? services : '' }

			${ data.partials.Contact.render( data, data.sections?.Contact ?? {} ) }
			${ data.partials.ServiceAreas.render( data, data.sections?.ServiceAreas ?? {} ) }
		`;
	}

	renderServicesSection( data, options ) {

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

			${ this.renderServices( data, options.items ?? [] ) }
		`;
	}

	renderServices( data, serviceItems ) {

		let markup = ``;

		for ( const service of serviceItems ) {

			const cta = data.partials.Link.render( data, {
				content: 'Learn More',
				umami: {
					event: data.events.bookNowCTA,
					location: 'Category Content',
					context: service.heading,
				},
				attributes: {
					href: service.url ?? '#contact',
					class: data.Category?.textOnlyServices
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

		if ( data.Category?.textOnlyServices ) {

			return /* html */ `
				<div class="Content__apply">
					${ markup }
				</div>
			`;
		}

		return markup;
	}
}

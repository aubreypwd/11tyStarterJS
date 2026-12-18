export default class Page {

	data() {
		return {
			layout: 'layouts/Base.11ty.js',
		};
	}

	render( data ) {

		return /* html */ `
			${ data.partials.Hero.render( data, data.Hero ) }

			${ false === data.Hero?.render
				? ''
				: data.partials.TrustBar.render( data, data.TrustBar ) }

			${ this.renderPageContent( data, data.PageContent ) }

			${ data.partials.About.render( data, data.About ) }
			${ data.partials.Testimonials.render( data, data.Testimonials ) }
			${ data.partials.Contact.render( data, data.Contact ) }
		`;
	}

	renderPageContent( data, options = {} ) {

		if ( false === options.render ) {
			return '';
		}

		return data.partials.Section.render( data, {
			sectionName: options.sectionName ?? 'Page__content',
			content: data.partials.Content.render( data, {
					...options,
				content: data.content,
			} ),
		} );
	}
}

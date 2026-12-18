export default class Category {

	data() {
		return {
			layout: 'layouts/Base.11ty.js',
		};
	}

	render( data ) {

		if ( ! data.description?.length ) {
			throw new TypeError( 'No description set.' );
		}

		return /* html */ `
			${ data.partials.Hero.render( data, {
				variation: 'lab',
				...data.Hero,
			} ) }

			${ false === data.Hero?.render
				? ''
				: data.partials.TrustBar.render( data, data.TrustBar ) }

			${ data.partials.PageContent.render( data, data.PageContent ) }

			${ data.partials.Services.render( data, data.Services ) }
			${ data.partials.About.render( data, data.About ) }
			${ data.partials.Testimonials.render( data, data.Testimonials ) }
			${ data.partials.Contact.render( data, data.Contact ) }
			${ data.partials.ServiceAreas.render( data, data.ServiceAreas ) }
		`;
	}
}

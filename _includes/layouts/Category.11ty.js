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
			${ renderPartial( data, 'Hero', deepMerge(
				{
					variation: 'lab',
				},
				data.Hero
			) ) }

			${ false === data.Hero?.render
				? ''
				: renderPartial( data, 'TrustBar', data.TrustBar ) }

			${ renderPartial( data, 'PageContent', data.PageContent ) }

			${ renderPartial( data, 'Services', data.Services ) }
			${ renderPartial( data, 'About', data.About ) }
			${ renderPartial( data, 'Testimonials', data.Testimonials ) }
			${ renderPartial( data, 'Contact', data.Contact ) }
			${ renderPartial( data, 'ServiceAreas', data.ServiceAreas ) }
		`;
	}
}

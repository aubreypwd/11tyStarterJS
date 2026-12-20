export default class Page {

	data() {
		return {
			layout: 'layouts/Base.11ty.js',
		};
	}

	render( data ) {

		return /* html */ `
			${ renderPartial( data, 'Hero', data.Hero ) }

			${ false === data.Hero?.render
				? ''
				: renderPartial( data, 'TrustBar', data.TrustBar ) }

			${ renderPartial( data, 'PageContent', data.PageContent ) }

			${ renderPartial( data, 'About', data.About ) }
			${ renderPartial( data, 'Testimonials', data.Testimonials ) }
			${ renderPartial( data, 'Contact', data.Contact ) }
		`;
	}
}

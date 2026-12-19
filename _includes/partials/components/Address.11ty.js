export default class Address {

	static styles = {
		10: 'css/partials/components/Address.css',
	};

	render( data ) {

		return /* html */ `
			<address class="Address">
				<p><strong class="Address__name">${ data.functions.sanitizeString( data.schema.localBusiness.name ) }</strong></p>
				<p>${ data.functions.sanitizeString( data.schema.localBusiness.address.streetAddress ) }</p>
				<p>${ data.functions.sanitizeString( data.schema.localBusiness.address.addressLocality ) }, ${ data.functions.sanitizeString( data.schema.localBusiness.address.addressRegion ) } ${ data.functions.sanitizeString( data.schema.localBusiness.address.postalCode ) }</p>
			</address>

			<p class="Address__contact">
				<span><a class="Address__link" title="Call Us" href="tel:${ data.functions.sanitizeString( data.schema.localBusiness.telephone, { html: false, markdown: false, attribute: true } ) }">${ data.functions.sanitizeString( data.functions.formatPhone( data.schema.localBusiness.telephone ), { html: false, markdown: false } ) }</a></span>
				<span><a class="Address__link" title="Email Us" href="mailto:${ data.functions.sanitizeString( data.schema.localBusiness.email, { html: false, markdown: false, attribute: true } ) }">${ data.functions.sanitizeString( data.schema.localBusiness.email, { html: false, markdown: false } ) }</a></span>
			</p>
		`;
	}
}

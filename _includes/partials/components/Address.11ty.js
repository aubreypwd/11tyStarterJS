export default class Address {

	static styles = {
		10: 'css/partials/components/Address.css',
	};

	render( data ) {

		return /* html */ `
			<address class="Address">
				<p><strong class="Address__name">${ sanitizeString( data.schema.localBusiness.name ) }</strong></p>
				<p>${ sanitizeString( data.schema.localBusiness.address.streetAddress ) }</p>
				<p>${ sanitizeString( data.schema.localBusiness.address.addressLocality ) }, ${ sanitizeString( data.schema.localBusiness.address.addressRegion ) } ${ sanitizeString( data.schema.localBusiness.address.postalCode ) }</p>
			</address>

			<p class="Address__contact">
				<span><a class="Address__link" title="Call Us" href="tel:${ sanitizeString( data.schema.localBusiness.telephone, { html: false, markdown: false, attribute: true } ) }">${ sanitizeString( formatPhone( data.schema.localBusiness.telephone ), { html: false, markdown: false } ) }</a></span>
				<span><a class="Address__link" title="Email Us" href="mailto:${ sanitizeString( data.schema.localBusiness.email, { html: false, markdown: false, attribute: true } ) }">${ sanitizeString( data.schema.localBusiness.email, { html: false, markdown: false } ) }</a></span>
			</p>
		`;
	}
}

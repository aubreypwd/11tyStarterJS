export default class Address {

	static styles = {
		10: 'css/partials/components/Address.css',
	};

	render( data ) {

		return /* html */ `
			<address class="Address">
				<p><strong class="Address__name">${ data.functions.escHtml( data.schema.localBusiness.name ) }</strong></p>
				<p>${ data.functions.escHtml( data.schema.localBusiness.address.streetAddress ) }</p>
				<p>${ data.functions.escHtml( data.schema.localBusiness.address.addressLocality ) }, ${ data.functions.escHtml( data.schema.localBusiness.address.addressRegion ) } ${ data.functions.escHtml( data.schema.localBusiness.address.postalCode ) }</p>
			</address>

			<p class="Address__contact">
				<span><a class="Address__link" title="Call Us" href="tel:${ data.functions.escHtml( data.schema.localBusiness.telephone ) }">${ data.functions.escHtml( data.functions.formatPhone( data.schema.localBusiness.telephone ) ) }</a></span>
				<span><a class="Address__link" title="Email Us" href="mailto:${ data.functions.escHtml( data.schema.localBusiness.email ) }">${ data.functions.escHtml( data.schema.localBusiness.email ) }</a></span>
			</p>
		`;
	}
}

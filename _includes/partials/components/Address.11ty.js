export default class Address {

	static styles = {
		10: 'css/partials/components/Address.css',
	};

	render( data ) {

		return /* html */ `
			<address class="Address">
				<p><strong class="Address__name">${ data.schema.localBusiness.name }</strong></p>
				<p>${ data.schema.localBusiness.address.streetAddress }</p>
				<p>${ data.schema.localBusiness.address.addressLocality }, ${ data.schema.localBusiness.address.addressRegion } ${ data.schema.localBusiness.address.postalCode }</p>
			</address>

			<p class="Address__contact">
				<span><a class="Address__link" title="Call Us" href="tel:${ data.schema.localBusiness.telephone }">${ data.functions.formatPhone( data.schema.localBusiness.telephone ) }</a></span>
				<span><a class="Address__link" title="Email Us" href="mailto:${ data.schema.localBusiness.email }">${ data.schema.localBusiness.email }</a></span>
			</p>
		`;
	}
}

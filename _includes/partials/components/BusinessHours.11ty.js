export default class BusinessHours {

	static styles = {
		10: 'css/partials/components/BusinessHours.css',
	};

	render( data ) {

		if ( false === Array.isArray( data.schema?.localBusiness?.openingHoursSpecification ) ) {
			return '';
		}

		return /* html */ `

			<dl class="BusinessHours">
				${ this.renderBusinessHours( data ) }
			</dl>
		`;
	}

	renderBusinessHours( data ) {

		const days = [
			'Monday',
			'Tuesday',
			'Wednesday',
			'Thursday',
			'Friday',
			'Saturday',
			'Sunday',
		];

		let markup = '';

		for ( const day of days ) {

			markup += /* html */ `
				<div class="BusinessHours__row">
					<dt class="BusinessHours__day">${ day }</dt>
					${ this.renderBusinessHour( data, day ) }
				</div>
			`;
		}

		return markup;
	}

	renderBusinessHour( data, day ) {

		const hours = data.schema.localBusiness.openingHoursSpecification.find( ( openingHours ) => {

			return Array.isArray( openingHours.dayOfWeek )
				? openingHours.dayOfWeek.includes( day )
				: openingHours.dayOfWeek === day;
		} );

		if ( 'undefined' === typeof hours ) {
			return /* html */ `<dd class="BusinessHours__value">Closed</dd>`;
		}

		return /* html */ `
			<dd class="BusinessHours__value">
				<time class="BusinessHours__time" datetime="${ data.functions.sanitizeString( hours.opens, { html: false, markdown: false, attribute: true } ) }">${ this.formatBusinessHour( hours.opens ) }</time> &ndash;
				<time class="BusinessHours__time" datetime="${ data.functions.sanitizeString( hours.closes, { html: false, markdown: false, attribute: true } ) }">${ this.formatBusinessHour( hours.closes ) }</time>
			</dd>
		`;
	}

	formatBusinessHour( time ) {

		// Opening hours are local clock times, independent of the build machine’s timezone.
		return new Intl.DateTimeFormat( 'en-US', {
			hour: 'numeric',
			minute: '2-digit',
			timeZone: 'UTC',
		} ).format( new Date( `1970-01-01T${ time }Z` ) );
	}
}

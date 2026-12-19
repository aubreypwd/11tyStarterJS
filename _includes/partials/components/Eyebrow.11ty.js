export default class Eyebrow {

	static styles = {
		2: 'css/partials/components/Eyebrow.css',
	};

	render( data, options = {} ) {

		if ( 'string' !== typeof options.text || '' === options.text.trim() ) {
			return '';
		}

		const sectionName = data.functions.sanitizeClassName( options.sectionName );

		return /* html */ `
			<${ options.tag ?? 'span' } class="Eyebrow ${ data.functions.sanitizeClassName( options.className ) } ${ sectionName ? `${ sectionName }__eyebrow` : '' }">
				${ data.functions.sanitizeString( options.text ) }
			</${ options.tag ?? 'span' }>
		`;
	}
}

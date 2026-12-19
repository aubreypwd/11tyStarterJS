export default class Eyebrow {

	static styles = {
		2: 'css/partials/components/Eyebrow.css',
	};

	render( data, options = {} ) {

		if ( 'string' !== typeof options.text || '' === options.text.trim() ) {
			return '';
		}

		const sectionName = sanitizeClassName( options.sectionName );

		return /* html */ `
			<${ options.tag ?? 'span' } class="Eyebrow ${ sanitizeClassName( options.className ) } ${ sectionName ? `${ sectionName }__eyebrow` : '' }">
				${ sanitizeString( options.text ) }
			</${ options.tag ?? 'span' }>
		`;
	}
}

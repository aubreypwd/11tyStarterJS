export default class Eyebrow {

	static styles = {
		2: 'css/partials/components/Eyebrow.css',
	};

	render( data, options = {} ) {

		if ( 'string' !== typeof options.text || '' === options.text.trim() ) {
			return '';
		}

		return /* html */ `
			<${ options.tag ?? 'span' } class="Eyebrow ${ data.functions.escHtml( options.className ?? '' ) }">
				${ data.functions.escHtml( options.text ) }
			</${ options.tag ?? 'span' }>
		`;
	}
}

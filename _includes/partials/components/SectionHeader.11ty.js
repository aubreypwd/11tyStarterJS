export default class SectionHeader {

	static styles = {
		10: 'css/partials/components/SectionHeader.css',
	};

	render( data, options = {} ) {

		options = {
			sectionName: 'SectionHeader',
			description: false,
			eyebrow: false,
			...options,
		};

		return /* html */ `

			<header class="
				SectionHeader
				${ data.functions.escHtml( options.sectionName ) }__header
				${ data.functions.escHtml( options.className ?? '' ) }">

					${ data.partials.Eyebrow.render( data, {
						text: options.eyebrow,
						tag: options.eyebrowTag,
						className: `SectionHeader__eyebrow ${ options.sectionName }__eyebrow`,
					} ) }

					<${ options.headingTag ?? 'h2' } class="
						SectionHeader__heading
						${ data.functions.escHtml( options.sectionName ) }__heading
						${ data.functions.escHtml( options.headingClassName ?? '' ) }">
							${ data.functions.escHtml( options.heading ) }
					</${ options.headingTag ?? 'h2' }>

					${ this.maybeRenderDescription( data, options ) }
			</header>
		`;
	}

	maybeRenderDescription( data, options ) {

		if ( 'string' !== typeof options.description || '' === options.description.trim() ) {
			return ``;
		}

		return /* html */ `
			<div class="SectionHeader__description">
				${ data.functions.markdown( options.description ) }
			</div>
		`;
	}
}

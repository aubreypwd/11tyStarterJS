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

		const sectionName = data.functions.sanitizeClassName( options.sectionName ) || 'SectionHeader';
		const eyebrowClass = options.useEyebrowStyle ? 'Eyebrow' : '';

		return /* html */ `

			<header class="
				SectionHeader
				${ sectionName }__header
				${ data.functions.sanitizeClassName( options.className ) } ${ eyebrowClass }">

					${ data.partials.Eyebrow.render( data, {
						text: options.eyebrow,
						tag: options.eyebrowTag,
						className: 'SectionHeader__eyebrow',
						sectionName,
					} ) }

					<${ options.headingTag ?? 'h2' } class="
						SectionHeader__heading
						${ sectionName }__heading
						${ data.functions.sanitizeClassName( options.headingClassName ) } ${ eyebrowClass }">
							${ data.functions.sanitizeString( options.heading ) }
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
				${ data.functions.sanitizeString( options.description, { markdown: 'outer' } ) }
			</div>
		`;
	}
}

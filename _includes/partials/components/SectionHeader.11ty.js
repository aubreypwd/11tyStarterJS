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
				${ options.sectionName }__header
				${ options.className ?? '' }">

					${ data.partials.Eyebrow.render( data, {
						text: options.eyebrow,
						tag: options.eyebrowTag,
						className: `SectionHeader__eyebrow ${ options.sectionName }__eyebrow`,
					} ) }

					<${ options.headingTag ?? 'h2' } class="
						SectionHeader__heading
						${ options.sectionName }__heading
						${ options.headingClassName ?? '' }">
							${ options.heading }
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

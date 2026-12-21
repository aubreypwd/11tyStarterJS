export default class SectionHeader {

	static styles = {
		10: 'css/partials/components/SectionHeader.css',
	};

	render( data, options = {} ) {

		options = deepMerge(
			{
				sectionName: 'SectionHeader',
				description: false,
				eyebrow: false,
			},
			options
		);

		if ( ! options.heading && ! options.eyebrow && ! options.description ) {
			return '';
		}

		const sectionName = sanitizeClassName( options.sectionName ) || 'SectionHeader';
		const eyebrowClass = options.useEyebrowStyle ? 'Eyebrow' : '';

		return /* html */ `

			<header class="
				SectionHeader
				${ sectionName }__header
				${ sanitizeClassName( options.className ) } ${ eyebrowClass }">

					${ renderPartial( data, 'Eyebrow', {
						text: options.eyebrow,
						tag: options.eyebrowTag,
						className: 'SectionHeader__eyebrow',
						sectionName,
					} ) }

					${ options.heading ? /* html */ `
						<${ options.headingTag ?? 'h2' } class="
							SectionHeader__heading
							${ sectionName }__heading
							${ sanitizeClassName( options.headingClassName ) } ${ eyebrowClass }">
								${ sanitizeString( options.heading ) }
						</${ options.headingTag ?? 'h2' }>
					` : '' }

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
				${ sanitizeString( options.description, { markdown: 'outer' } ) }
			</div>
		`;
	}
}

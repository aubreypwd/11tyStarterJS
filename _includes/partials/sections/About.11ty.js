export default class About {

	static styles = {
		10: 'css/partials/sections/About.css',
	};

	render( data, options = {} ) {

		if ( false === options.render ) {
			return '';
		}

		options = {
			content: this.getAboutCopy(),
			sectionHeader: {},
			...options,
		};

		return data.partials.Section.render( data, {
			sectionName: 'About',
			content: /* html */ `
				<div class="About__photo">
					<div class="About__photo-container">
						${ data.partials.Image.render( data, {
							class: 'About__photo-image',
							src: 'https://placehold.co/600x600?text=Team+Portrait',
							alt: 'Team portrait placeholder',
							width: 600,
							height: 600,
						} ) }
					</div>
				</div>

				<div class="About__info">

					${ data.partials.SectionHeader.render( data, {
						sectionName: 'About',
						eyebrow: 'About Alex',
						eyebrowTag: 'h2',
						headingTag: 'span',
						heading: 'Meet the Person Behind the Plan',
						headingClassName: 'About__info-heading',
						...options.sectionHeader,
					} ) }

					<div class="About__info-content">
						${ data.functions.sanitizeString( options.content, { markdown: 'outer' } ) }
					</div>
				</div>
			`,
		} );
	}

	getAboutCopy() {

		return `
			Alex Morgan owns Northline & Co. and coordinates each project, from the first estimate to the final review.

			You work with Alex from the first conversation through the project review. Your priorities, decisions, and open questions stay in a shared written plan.
		`;
	}
}

export default class TrustBar {

	static styles = {
		10: 'css/partials/sections/TrustBar.css',
	};

	render( data, options = {} ) {

		options = {
			variation: 'default',
			render: true,
			...options,
		};

		if ( false === options.render ) {
			return '';
		}

		const proofs = [
			{
				heading: 'Owner-Led Project Coordination',
				icon: /* html */ `<svg viewBox="0 0 24 24" focusable="false"><circle cx="12" cy="7" r="4"></circle><path d="M3 21v-2a9 6 0 0 1 18 0v2"></path></svg>`,
				subheading: 'Northline & Co. is a fictional business led by Alex Morgan, its owner and project coordinator.',
			},
			{
				heading: 'A Shared Written Plan',
				icon: /* html */ `<svg viewBox="0 0 24 24" focusable="false"><path d="M5 2h10l4 4v16H5z M14 2v5h5 M8 11h8 M8 15h8 M8 19h5"></path></svg>`,
				subheading: 'The sample plan keeps priorities, decisions, and open questions in one place.',
			},
			{
				heading: 'Support Through Project Review',
				icon: /* html */ `<svg viewBox="0 0 24 24" focusable="false"><path d="M20 11v10H3V4h12 M7 11l5 5L22 3"></path></svg>`,
				subheading: 'Example services cover discovery, planning, coordinated delivery, and a final project review.',
			},
		];

		return data.partials.Section.render( data, {
			sectionName: 'TrustBar',
			sectionVariation: options.variation,
			content: /* html */ `
				<ul class="TrustBar__proofs">
					${ this.renderItems( data, proofs ) }
				</ul>
			`,
		} );
	}

	renderItems( data, proofs ) {

		let markup = ``;

		for ( const proof of proofs ) {
			markup += /* html */ `
				<li class="TrustBar__proof">

					${ proof.icon ? /* html */ `
						<span aria-hidden="true" class="TrustBar__icon">
							<span class="TrustBar__icon-surround">${ proof.icon }</span>
						</span>
					` : '' }

					<div class="TrustBar__content">

						<p class="TrustBar__proof-heading">${ data.fn.escHtml( proof.heading ?? 'Heading' ) }</p>

						<div class="TrustBar__proof-subheading">${ data.fn.markdown( proof.subheading ?? 'Subheading' ) }</div>
					</div>
				</li>
			`;
		}

		return markup;
	}
}

export default class Hero {

	static styles = {
		10: 'css/partials/sections/Hero.css',
	};

	render( data, options = {} ) {

		if ( false === options.render ) {
			return '';
		}

		options = {
			showCallsToAction: true,
			locationLabel: `${ data.schema.localBusiness.address.addressLocality }, ${ data.schema.localBusiness.address.addressRegion }`,
			...options,
		};

		if ( 'string' !== typeof options.heading || ! options.heading.trim() ) {
			throw new TypeError( 'Hero requires a heading.' );
		}

		if ( 'lab' === options.variation ) {

			if ( 'string' !== typeof options.headline || ! options.headline.trim() ) {
				throw new TypeError( 'The LAB Hero requires a headline.' );
			}

			return data.partials.Section.render( data, {
				sectionName: 'Hero',
				content: /* html */ `
					<div class="Hero__content Hero__content--lab">
						<div class="Hero__content-wrapper">
							<h1 class="Hero__title">
								<span class="Hero__heading">${ data.functions.sanitizeString( options.heading ) }</span>
								${ options.showLocation
									? /* html */ `<span class="Hero__location"> in ${ data.functions.sanitizeString( options.locationLabel ) }</span>`
									: '' }
							</h1>

							<p class="Hero__headline">${ data.functions.sanitizeString( options.headline ) }</p>

							${ options.showOwnerIntroduction
								? /* html */ `<p class="Hero__with">With <a href="#about" class="Hero__learn-more-about-alex">Alex Morgan</a>, your project coordinator at Northline &amp; Co.</p>`
								: '' }

							${ options.subheading?.length
								? /* html */ `<h2 class="Hero__subheading">${ data.functions.sanitizeString( options.subheading ) }</h2>`
								: '' }

							${ options.description?.length
								? /* html */ `<div class="Hero__description">${ data.functions.sanitizeString( options.description, { markdown: 'outer' } ) }</div>`
								: '' }

							${ options.showCallsToAction ? this.renderCallsToAction( data ) : '' }
						</div>
					</div>
				`,
			} );
		}

		if ( 'blog' === options.variation ) {

			return data.partials.Section.render( data, {
				sectionName: 'Hero',
				content: /* html */ `
					<div class="Hero__content Hero__content--blog">
						<div class="Hero__content-wrapper">
							<h1 class="Hero__title">
								<span class="Hero__headline">${ data.functions.sanitizeString( options.heading ) }</span>
							</h1>

							${ data.partials.PostDate.render( data, { date: options.date } ) }

							${ options.description?.length
								? /* html */ `<div class="Hero__description">${ data.functions.sanitizeString( options.description, { markdown: 'outer' } ) }</div>`
								: '' }

							${ options.categories ?? '' }
						</div>
					</div>
				`,
			} );
		}

		return data.partials.Section.render( data, {
			sectionName: 'Hero',
			content: /* html */ `
				<div class="Hero__content Hero__content--default">
					<div class="Hero__content-wrapper">
						<h1 class="Hero__title">
						<span class="Hero__headline">${ data.functions.sanitizeString( options.heading ) }</span>
							${ options.showLocation
								? /* html */ `<span class="Hero__location"> in ${ data.functions.sanitizeString( options.locationLabel ) }</span>`
								: '' }
						</h1>

						${ options.showOwnerIntroduction
							? /* html */ `<p class="Hero__with">With <a href="#about" class="Hero__learn-more-about-alex">Alex Morgan</a>, your project coordinator at Northline &amp; Co.</p>`
							: '' }

						${ options.subheading?.length
								? /* html */ `<h2 class="Hero__subheading">${ data.functions.sanitizeString( options.subheading ) }</h2>`
							: '' }

						${ options.description?.length
						? /* html */ `<div class="Hero__description">${ data.functions.sanitizeString( options.description, { markdown: 'outer' } ) }</div>`
							: '' }

						${ options.showCallsToAction ? this.renderCallsToAction( data ) : '' }
					</div>
				</div>
			`,
		} );
	}

	renderCallsToAction( data ) {

		return /* html */ `
			<div class="Hero__ctas">
				${ data.partials.PrimaryCTA.render( data, {
					analyticsLocation: 'Hero',
				} ) }

				${ data.partials.SecondaryCTA.render( data, {
					analyticsLocation: 'Hero',
				} ) }
			</div>
		`;
	}
}

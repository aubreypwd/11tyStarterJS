export default class ContentPhoto {

	static styles = {
		10: 'css/partials/components/ContentPhoto.css',
	};

	render( data, options = {} ) {

		options = {
			reverse: false,
			...options,
		};

		return /* html */ `

			<div class="Content__photo${ options.reverse ? ' Content__photo--reverse' : '' }">

				<!-- Image -->
				<div class="Content__photo-block">
					${ data.partials.Image.render( data, {
						class: 'Content__photo-placeholder',
						src: options.image,
						alt: options.alt,
						width: 800,
						height: 600,
					} ) }
				</div>

				<!-- Content -->
				<div class="Content__photo-block">
					${ data.functions.sanitizeString( options.content ?? '', { markdown: 'outer' } ) }
				</div>
			</div>
		`;
	}
}

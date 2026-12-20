export default class ContentPhoto {

	static styles = {
		10: 'css/partials/components/ContentPhoto.css',
	};

	render( data, options = {} ) {

		options = deepMerge(
			{
				reverse: false,
			},
			options
		);

		return /* html */ `

			<div class="Content__photo${ options.reverse ? ' Content__photo--reverse' : '' }">

				<!-- Image -->
				<div class="Content__photo-block">
					${ renderPartial( data, 'Image', {
						class: 'Content__photo-placeholder',
						src: options.image,
						alt: options.alt,
						width: 800,
						height: 600,
					} ) }
				</div>

				<!-- Content -->
				<div class="Content__photo-block">
					${ sanitizeString( options.content ?? '', { markdown: 'outer' } ) }
				</div>
			</div>
		`;
	}
}

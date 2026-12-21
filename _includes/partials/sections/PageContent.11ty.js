export default class PageContent {

	render( data, options = {} ) {

		if ( false === options.render || ! data.content?.trim() ) {
			return '';
		}

		options = deepMerge(
			{
				renderMarkdown: false,
			},
			options
		);

		options.content = data.content;

		return renderPartial( data, 'Section', {
			sectionName: options.sectionName ?? 'Page__content',
			content: renderPartial( data, 'Content', options ),
		} );
	}
}

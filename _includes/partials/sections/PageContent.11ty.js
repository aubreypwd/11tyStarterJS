export default class PageContent {

	render( data, options = {} ) {

		if ( false === options.render || ! data.content.trim() ) {
			return '';
		}

		return renderPartial( data, 'Section', {
			sectionName: options.sectionName ?? 'Page__content',
			content: renderPartial( data, 'Content', {
				renderMarkdown: false,
				...options,
				content: data.content,
			} ),
		} );
	}
}

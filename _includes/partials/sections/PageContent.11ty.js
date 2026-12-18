export default class PageContent {

	render( data, options = {} ) {

		if ( false === options.render || ! data.content.trim() ) {
			return '';
		}

		return data.partials.Section.render( data, {
			sectionName: options.sectionName ?? 'Page__content',
			content: data.partials.Content.render( data, {
				renderMarkdown: false,
				...options,
				content: data.content,
			} ),
		} );
	}
}

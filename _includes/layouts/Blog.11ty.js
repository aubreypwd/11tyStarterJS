export default class Blog {

	static styles = {
		20: 'css/layouts/Blog.css',
	};

	data() {
		return {
			layout: 'layouts/Base.11ty.js',
			title: 'Blog',
		};
	}

	render( data ) {

		return /* html */ `
			${ data.partials.Hero.render( data, {
				heading: data.archive.tag
					? `Blog ${ data.settings.titleSeparator } ${ data.archive.tag }`
					: 'Blog',
				showCallsToAction: false,
				...data.Hero,
			} ) }

			${ data.partials.Section.render( data, {
				sectionName: 'Blog',
				content: data.partials.Content.render( data, {
					renderMarkdown: false,
					content: data.content,
				} ),
			} ) }

			${ data.partials.About.render( data ) }
			${ data.partials.Contact.render( data ) }
		`;
	}
}

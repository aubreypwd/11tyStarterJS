export default class FirstPost extends mdContent {

	data() {
		return {
			permalink: '/blog/firstpost/',
			mdContent: 'md/blog/FirstPost.md',
			title: 'This is my first post.',
			description: 'This is a post on My Blog about agile frameworks.',
			date: '2018-05-01',
			tags: [ 'another tag' ],
		};
	}
}

export default class SecondPost extends mdContent {

	data() {
		return {
			permalink: '/blog/secondpost/',
			mdContent: 'md/blog/SecondPost.md',
			title: 'This is my second post with a much longer title.',
			description: 'This is a post on My Blog about leveraging agile frameworks.',
			date: '2018-07-04',
			tags: [ 'number 2' ],
		};
	}
}

export default class FifthPost extends mdContent {

	data() {
		return super.data( {
			permalink: '/blog/fifthpost/',
			mdContent: 'md/blog/FifthPost.md',
			date: '2023-01-23',
			draft: true,
		} );
	}
}

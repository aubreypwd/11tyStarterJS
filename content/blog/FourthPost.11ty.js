export default class FourthPost extends mdContent {

	data() {
		return super.data( {
			permalink: '/blog/fourthpost/',
			mdContent: 'md/blog/FourthPost.md',
			date: '2018-09-30',
			tags: [ 'second tag' ],
		} );
	}
}

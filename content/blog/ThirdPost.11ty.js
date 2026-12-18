export default class ThirdPost extends mdContent {

	data() {
		return super.data( {
			permalink: '/blog/thirdpost/',
			mdContent: 'md/blog/ThirdPost.md',
			date: '2018-08-24',
			tags: [ 'second tag', 'posts with two tags' ],
		} );
	}
}

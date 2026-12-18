export default class SecondPost extends mdContent {

	data() {
		return super.data( {
			permalink: '/blog/secondpost/',
			mdContent: 'md/blog/SecondPost.md',
			date: '2018-07-04',
			tags: [ 'number 2' ],
		} );
	}
}

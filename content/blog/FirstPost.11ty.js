export default class FirstPost extends mdContent {

	data() {
		return super.data( {
			permalink: '/blog/firstpost/',
			mdContent: 'md/blog/FirstPost.md',
			date: '2018-05-01',
			tags: [ 'another tag' ],
		} );
	}
}

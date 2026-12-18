export default class Sitemap {

	data() {
		return {
			layout: false,
			permalink: '/sitemap.xml',
			eleventyExcludeFromCollections: true,
		};
	}

	render( data ) {

		let urls = '';

		for ( const page of data.collections.all ) {

			// Include generated post and archive URLs, but skip feeds and non-HTML assets.
			if ( ! page.outputPath?.endsWith( '.html' ) ) {
				continue;
			}

			if ( ! page.url || page.data.robots?.includes( 'noindex' ) ) {
				continue;
			}

			urls += /* xml */ `
				<url>
					<loc>${ data.functions.escHtml( new URL( page.url, data.metadata.url ).href ) }</loc>
					<lastmod>${ data.functions.dateToFormat( page.date, 'yyyy-LL-dd' ) }</lastmod>
				</url>
			`;
		}

		return /* xml */ `
			<?xml version="1.0" encoding="utf-8"?>
			<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
				${ urls }
			</urlset>
		`.trimStart();
	}
}

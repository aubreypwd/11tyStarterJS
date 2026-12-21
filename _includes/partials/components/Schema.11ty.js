import {
	createSchemaOrgGraph,
	defineWebPage,
	defineWebSite
} from '@unhead/schema-org';

export default class Schema {

	render( data ) {

		const graph = createSchemaOrgGraph();
		const path = data.page?.url || '/';
		const business = data.schema.localBusiness;

		graph.push( Object.values( {

			WebSite: defineWebSite( {
				name: business.name,
				description: business.description,
				inLanguage: data.metadata.language,
				url: data.metadata.url,
			} ),

			WebPage: defineWebPage( {
				name: data.title,
				description: data.description,
				inLanguage: data.metadata.language,
				url: new URL( data.page.url, data.metadata.url ).href,
			} ),

			...( data.layoutSchema || {} ),
			...( data.pageSchema || {} ),
		} ).filter( Boolean ) );

		return /* html */ `
			<script type="application/ld+json" eleventy:ignore>
				${ JSON.stringify( {
					'@context': 'https://schema.org',
					'@graph': graph.resolveGraph( {
						path: path,
						host: data.metadata.url,
						inLanguage: data.language || data.metadata.language,
						title: data.title || business.name,
						description: data.description || business.description,
						trailingSlash: path === '/' || path.endsWith( '/' ),
					} ),
				} ) }
			</script>
		`.trimStart();
	}
}

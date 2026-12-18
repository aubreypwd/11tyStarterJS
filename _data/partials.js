import { basename } from 'node:path';
import functions from './functions.js';

// Eleventy calls this global data file and exposes each instance as data.partials.ClassName.
export default async function getPartials() {

	const partials = {};

	// Both discovery and module loading read from disk. Finish each import before registering it.
	for ( const path of await functions.findTemplateFiles( '_includes/partials' ) ) {

		const name = basename( path, '.11ty.js' );
		const Partial = await functions.importTemplate( path );

		if ( Object.hasOwn( partials, name ) ) {
			throw new Error( `Duplicate partial name in ${ path }.` );
		}

		if ( 'function' !== typeof Partial.prototype?.render ) {
			throw new TypeError( `Partial ${ path } must have a render() method.` );
		}

		partials[ name ] = new Partial();
	}

	return partials;
}

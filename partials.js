import { globSync, statSync } from 'node:fs';
import { basename } from 'node:path';
import { pathToFileURL } from 'node:url';

// Use the modification time to refresh edited partials during local rebuilds.
export async function loadPartial( path ) {

	const url = pathToFileURL( path );
	url.searchParams.set( 'mtime', statSync( path ).mtimeMs );

	const { default: Partial } = await import( url );

	if ( 'function' !== typeof Partial?.prototype?.render ) {
		throw new TypeError( `${ path } must export a partial class with a render() method.` );
	}

	return Partial;
}

export async function getPartials() {

	const partials = {};

	for ( const path of globSync( '_includes/partials/**/*.11ty.js' ).sort() ) {

		const name = basename( path, '.11ty.js' );

		if ( Object.hasOwn( partials, name ) ) {
			throw new Error( `Duplicate partial name in ${ path }.` );
		}

		const Partial = await loadPartial( path );
		partials[ name ] = new Partial();
	}

	return partials;
}

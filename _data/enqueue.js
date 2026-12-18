import { globSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadPartial } from '../_includes/utils/partials.js';

// Eleventy calls this once per build. Reuse the partials already loaded by the config.
export default async function enqueue( data ) {

	const partials = [];

	for ( const partial of Object.values( data.partials ) ) {
		partials.push( partial.constructor );
	}

	// Eleventy renders layout partials directly, so their classes are absent from data.partials.
	for ( const path of globSync( '_includes/layouts/**/*.11ty.js' ).sort() ) {
		partials.push( await loadPartial( path ) );
	}

	return {
		styles: enqueueFiles( partials, 'styles' ),
		scripts: enqueueFiles( partials, 'scripts' ),
	};
}

function enqueueFiles( partials, property ) {

	const registrations = [];

	for ( const Partial of partials ) {

		for ( const [ priority, path ] of Object.entries( Partial[ property ] ?? {} ) ) {

			if ( '' === priority.trim() || false === Number.isFinite( Number( priority ) ) ) {
				throw new TypeError( `${ Partial.name }.${ property } has an invalid priority: ${ priority }` );
			}

			if ( 'string' !== typeof path || '' === path.trim() ) {
				throw new TypeError( `${ Partial.name }.${ property }[${ priority }] needs a file path.` );
			}

			registrations.push( { priority: Number( priority ), path: resolve( path ) } );
		}
	}

	// Sort first so the lowest priority wins when two owners share a file.
	registrations.sort( ( first, second ) => first.priority - second.priority );

	const queue = new Map();

	for ( const { path } of registrations ) {
		if ( false === queue.has( path ) ) {
			queue.set( path, readFileSync( path, 'utf8' ) );
		}
	}

	return Array.from( queue.values() ).join( '\n' );
}

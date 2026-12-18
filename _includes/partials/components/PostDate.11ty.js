export default class PostDate {

	render( data, options ) {

		return /* html */ `
			<time datetime="${ data.functions.dateToFormat( options.date, 'yyyy-LL-dd' ) }">
				${ data.functions.dateToFormat( options.date, options.format ?? 'LLLL d, yyyy' ) }
			</time>
		`;
	}
}

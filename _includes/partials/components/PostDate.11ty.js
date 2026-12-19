export default class PostDate {

	render( data, options ) {

		return /* html */ `
			<time datetime="${ dateToFormat( options.date, 'yyyy-LL-dd' ) }">
				${ dateToFormat( options.date, options.format ?? 'LLLL d, yyyy' ) }
			</time>
		`;
	}
}

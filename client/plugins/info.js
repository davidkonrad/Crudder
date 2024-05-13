/**
 * crudder plugin
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

'use strict';

const info = (function() {

	const init = function(params, self) {
		if (self && self.parseValues) {
			const f = Object.keys(self.parseValues.funcMatcher)
			console.log(f.length + ' functions')
			console.log(f.toString())
			const a = Object.keys(self.parseValues.funcAliases)
			console.log(a.length + ' aliases')
			console.log(f.toString())
		}
	}

	return {
		init
	}

})();

export { info } 


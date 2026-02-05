/**
 * Crudder plugin template
 *
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

'use strict';

const responseMonitor = (function() {
	const name = 'responseMonitor'
	let is_enabled = true

	async function afterFetch(data) {
		console.log(`${name} plugin afterFetch`, data)
		return data
	}

	return {
		name: name,
		init,
		beforeParse,
		afterParse,
		beforeFetch,
		afterFetch,
		export: {
			get enabled() { return is_enabled },
			set enabled(val) { is_enabled = val }
		}
	}

})();



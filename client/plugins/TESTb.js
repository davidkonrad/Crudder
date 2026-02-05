/**
 * Crudder plugin template
 *
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

'use strict';

const TESTb = (function() {
	let name = 'TESTb'
	let is_enabled = true

	const init = function(params, self) {
		console.log(`${name} plugin init`, params, self)
	}

	async function beforeFetch(data) {
		console.log(`${name} plugin beforeFetch`)
		return data
	}

	async function afterFetch(data) {
		console.log(`${name} plugin afterFetch`, data)
		return data
	}

	return {
		init,
		beforeFetch,
		afterFetch,
		export: {
			get enabled() { return is_enabled },
			set enable(val) { is_enabled = val }
		}
	}

})();



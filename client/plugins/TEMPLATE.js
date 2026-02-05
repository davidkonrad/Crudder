/**
 * Crudder plugin template
 *
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

'use strict';

const <pluginFunctionName> = (function() {
	const name = '<pluginName>'
	let is_enabled = true

	const init = function(params, self) {
		console.log(`${name} plugin init`, params, self)
	}

	async function beforeParse(data) {
		console.log(`${name} plugin beforeParse`)
		return data
	}

	async function afterParse(data) {
		console.log(`${name} plugin afterParse`)
		return data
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



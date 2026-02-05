/**
 * Crudder plugin
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

'use strict';

const measure = (function() {
	const name = 'measure'
	let startTime = undefined
	let endTime = undefined
	let _callback = undefined

	async function beforeFetch(data) {
		startTime = performance.now()
		return data
	}

	async function afterFetch(data) {
		endTime = performance.now()
		if (typeof _callback === 'function') {
			_callback({ 
				time: endTime - startTime, 
				startTime: startTime, 
				endTime: endTime 
			})
		}
		return data
	}

	return {
		name: name,
		beforeFetch,
		afterFetch,
		export: {
			set callback(f) { _callback = f }
		}
	}

})();



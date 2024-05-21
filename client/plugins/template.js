/**
 * crudder plugin
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

'use strict';

const template = (function() {

/*
	const init = function(params, self) {
		console.log('template init()', params, self)
	}
*/
	async function init(params, self) {
		console.log('template init()', params, self)
	}

	async function beforeFetch(data) {
		console.log('template beforeFetch()')
		return data
	}

	async function afterFetch(data) {
		console.log('template afterFetch()', data)
		return data
	}

	return {
		init,
		beforeFetch,
		afterFetch
	}

})();

export { template } 


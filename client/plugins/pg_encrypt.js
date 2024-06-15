/**
 * crudder plugin, helper for playground encryption
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

'use strict';

const pg_encrypt = (function() {

	async function afterFetch(data) {
		try {
			const d = JSON.parse(data)
			const textarea = document.getElementById('textarea-raw')
			if (d.data && textarea) textarea.innerText = data
			return data
		} catch (e) {
			return data
		}
	}

	return {
		afterFetch
	}

})();

export { pg_encrypt } 


/**
 * crudder plugin, helper for playground encryption
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

'use strict';

const pg_encrypt = (function() {
	let is_enabled = true

	async function afterFetch(data) {
		console.log('PG_ENCRYPT AFTERFETCH', data)
		try {
			const d = JSON.parse(data)
			console.log('pg_emcrypt afterFetch', d)
			const textarea = document.getElementById('textarea-raw')
			if (d.data && textarea) textarea.innerText = data
			return data
		} catch (e) {
			return data
		}
	}

	const getIsEnabled = () => { return is_enabled }
	const enable = (val) => { is_enabled = val }

	return {
		afterFetch,
		export: {
			isEnabled: getIsEnabled,
			enable: enable
		}
	}

})();




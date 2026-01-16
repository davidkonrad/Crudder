/**
 * crudder plugin
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

'use strict';

const schema = (function() {
	let is_enabled = true
	let tables = []

	const init = function(params, self) {
		console.log('self', self)		
		self.tables().then(function(res) {
			res.forEach(function(table) {
				self.describe(table.name).then(function(info) {
					tables[table.name] = info
				})
			})
		})
		console.log(tables)
	}

	async function beforeFetch(data) {
		console.log('template beforeFetch()')
		return data
	}

	async function afterFetch(data) {
		console.log('template afterFetch()', data)
		return data
	}

	const getIsEnabled = () => { return s_enabled }
	const enable = (val) => { is_enabled = val }

	return {
		init,
		beforeFetch,
		afterFetch,
		export: {
			isEnabled: getIsEnabled,
			enable: getIsEnabled
		}
	}

})();

export { schema } 


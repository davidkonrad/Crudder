/**
 * Crudder plugin 
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

'use strict';

const sqlMonitor = (function() {
	let instance = undefined
	let is_enabled = true
	let _callback = undefined

	const init = function(params, self) {
		instance = self
	}

	async function afterParse(data) {
		if (!is_enabled) return data
		const debug = Object.assign({}, data)
		debug.__debug_sql = true
		return instance.process()(debug, true).then(function(res) {
			const sql = res.sql ? res.sql : '<No SQL provided>'
			if (typeof _callback === 'function') {
				_callback(sql)
			} else {
				console.log(sql) //!?
			}
			return data
		})
	}

	return {
		name: 'sqlMonitor',
		init,
		afterParse,
		export: {
			get enabled() { return is_enabled },
			set enabled(val) { is_enabled = val },
			set callback(f) { _callback = f }
		}
	}

})();


if (typeof module === 'object' && module && typeof module.exports === 'object') {
	module.exports = sqlMonitor
} else {
	if (window) window.sqlMonitor = sqlMonitor
}


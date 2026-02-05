/**
 * Crudder plugin
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const cache = (function() {
	const cache_prefix = 'crudder-cache-'
	let is_enabled = true
	let cache_key = undefined
	let cache_hits = 0
	let cache_bytes = 0
	let cache_latest = false
	
	const storage = function(key, value) {
		if (!value) return localStorage.getItem(key)
		try {
			localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value))
			return true
		} catch (err) {
			console.error(err)
			return false
		}
	}

	const local = (function() {	
		const getKey = path => { return cache_prefix + path.replace(/[^a-zA-Z0-9]/g, '') }
		const test = path => { return (getKey(path) in localStorage) }
		const get = path => { return storage(getKey(path)) }
		const set = (path, response) => { return storage(getKey(path), response) }
		return { test, get, set }
	})()

	async function beforeFetch(data) {
		console.log('cache beforeFwtch', is_enabled)
		if (!is_enabled) return data
		cache_key = JSON.stringify(data)
		cache_latest = local.test(cache_key)
		if (cache_latest) {
			data = local.get(cache_key)
			cache_bytes += data.length
			cache_hits += 1
			console.log(`cache: ${cache_hits} hits, ${cache_bytes} bytes`)
			return JSON.parse(data)
		}
		return data
	}

	async function afterFetch(data) {
		if (!is_enabled) return data
		local.set(cache_key, data)
		return data
	}

	return {
		name: 'cache',
		beforeFetch,
		afterFetch,
		export: {
			get hits() { return cache_hits },
			get bytes() { return cache_bytes },
			get latest() { return cache_latest },
			get enabled() { return is_enabled },
			set enabled(val) { is_enabled = val }
		}
	}

})();



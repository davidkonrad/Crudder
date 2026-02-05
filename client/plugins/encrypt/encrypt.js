/**
 * Crudder plugin
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

'use strict';

const encrypt = (function() {	// eslint-disable-line no-unused-vars
	let instance = undefined
	let is_enabled = true
	let rawCallback = undefined
	let path = undefined
	let token = undefined
	let counter = 0

	const init = function(params, self) {
		instance = self
		path = instance.settings.host + instance.settings.api_path + instance.settings.api_file
		fetch(path, { 
			method: 'POST',
			headers: instance.settings.headers,
			body: '__action=prepared&__table=Encrypt_GetToken'
		}).then(r => r.json()).then(res => {
			token = res.token
		}).catch(function(error) {
			console.log(error)
		})
	}

	const urlEncode = function(data) {
		let r = ''
		for (let arg in data) {
			r += arg + '=' + encodeURIComponent(data[arg]) + '&'
		}
		return r
	}

	async function decrypt(data) {
		counter = counter + 1
		const iv = new Uint8Array(data.iv.match(/.{1,2}/g).map(byte => parseInt(byte, 16)))
		const ctStr = atob(data.data)
		const ctArray = new Uint8Array(ctStr.split('').map(c => c.charCodeAt(0)))
		const pwUtf8 = new TextEncoder().encode(counter + '-' + token)
		const pwHash = await window.crypto.subtle.digest('SHA-256', pwUtf8)
		const alg = { name: 'AES-CBC', iv: iv }
		const key = await window.crypto.subtle.importKey('raw', pwHash, alg, false, ['decrypt'])
		const ptBuffer = await window.crypto.subtle.decrypt(alg, key, ctArray)
		const plainText = new TextDecoder().decode(ptBuffer)
		return JSON.parse(plainText)
	}

	async function beforeFetch(data) {
		console.log('encrypt beforeFetch', is_enabled)
		if (!is_enabled) return data
		const nd = {}
		for (let d in data) {
			switch (d) {
				case '__action':
					nd.__org__action = data[d]
					break
				case '__table':
					nd.__org__table = data[d]
					break
				default:
					nd[d] = data[d]
					break;
			}
		}
		nd.__action = 'prepared'
		nd.__table = 'Encrypt_Encrypt'
		let result = undefined

		await fetch( path, { 
			method: 'POST',
			headers: instance.settings.headers,
			body: urlEncode(nd)
		}).then(r => r.text()).then(text => {
			if (typeof rawCallback === 'function') rawCallback(text)
			result = decrypt(JSON.parse(text))
		}).catch( (error) => {
			console.log(error)
			result = error 
		})
		return result
	}

	return {
		name: 'encrypt',
		init,
		beforeFetch,
		export: {
			get enabled() { return is_enabled },
			set enabled(val) { is_enabled = val },
			set rawCallback(f) { rawCallback = f }
		}
	}

})();



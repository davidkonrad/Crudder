/**
 * crudder plugin
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

'use strict';

const encrypt = (function() {

	let counter = 0
	let instance = undefined
	let token = undefined
	let is_enabled = true

	const init = function(params, self) {
		if (token || !params || !self || !self.instance) return
		instance = self.instance
		fetch(instance.settings.host + instance.settings.api_path + instance.settings.api_file, { 
			method: 'POST',
			headers: instance.settings.headers,
			body: '__action=prepared&__table=Encrypt_GetToken'
		}).then(r => r.json()).then(res => {
			token = res.token
		}).catch(function(error) {
			console.log(error)
		})
	}

	const enable = function(val) {
		is_enabled = val
	}

	const urlEncode = function(data) {
		let r = ''
		for (let arg in data) {
			r += arg + '=' + encodeURIComponent(data[arg]) + '&'
		}
		return r
	}

/*
	const decrypt = function(data) {
		counter = counter + 1
		if (!window.CryptoJS || !window.CryptoJS.enc) {
			console.warn( 'CryptoJS not loaded ... ' )
			return data
		}
		try {
			const encrypted = data.data
			const salt = CryptoJS.enc.Hex.parse(data.salt)
			const iv = CryptoJS.enc.Hex.parse(data.iv)
			const key = CryptoJS.PBKDF2(counter+'-'+token, salt, { hasher: CryptoJS.algo.SHA512, keySize: 64/8, iterations: 99 })
			const decrypted = CryptoJS.AES.decrypt(encrypted, key, { iv: iv })
			const rawText = decrypted.toString(CryptoJS.enc.Utf8)
			return JSON.parse(rawText)
		} catch (error) {
			console.warn('decryption failed')
			return ''
		}
	}
*/

	async function decrypt(data) {
		counter = counter + 1
		const iv = new Uint8Array(data.iv.match(/.{1,2}/g).map(byte => parseInt(byte, 16)))

		const ctStr = atob(data.data);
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
		await fetch( instance.settings.host + instance.settings.api_path + instance.settings.api_file, { 
			method: 'POST',
			headers: instance.settings.headers,
			body: urlEncode(nd)
		}).then(r => r.text()).then(text => {
			instance.processPlugins('afterFetch', text)
			result = decrypt(JSON.parse(text))
		}).catch( (error) => {
			console.log(error)
			result = error 
		})
		return result
	}

/* -- beforeFetch using promise
	const beforeFetch = function(data) {
		return new Promise( (resolve, reject) => {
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
			fetch( settings.host + settings.api_path + settings.api_file, { 
				method: 'POST',
				headers: settings.headers,
				body: urlEncode(nd)
			}).then(r => r.text()).then(text => {
				resolve(decrypt(JSON.parse(text)))
			}).catch( (error) => {
				console.log(error)
				reject(error)
			})
		})
	}
*/

	return {
		init,
		beforeFetch,
		export: {
			enable: enable,
		}
	}

})();

export { encrypt } 


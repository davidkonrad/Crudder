/**
 * Crudder client
 *
 * (c) 2019- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

(function(window) {
'use strict';

const Crudder = function(p) {
	p = p || {}
	const toType = (o) => ({}).toString.call(o).match(/\s([a-zA-Z]+)/)[1].toLowerCase()

	const _host = p.host || ''
	const _api_path = p.api_path || 'crudder/server/'
	const _api_file = 'Crudder.php'
	const _insert = p.insert || p.create || false
	const _update = p.update || false
	const _delete = p.delete || p.remove || false
	const _reject_on_error = p.reject_on_error || false
	const _plugins = p && p.plugins ? [] : false

	let _encrypt = p.encrypt || false
	let _token = toType(p.token) === 'function' ? p.token.call() : !p.token ? p.token : undefined

	const _headers = {
		'Accept': 'application/json, text/plain, application/crudder',
		'Content-Type': 'application/x-www-form-urlencoded'
	}

	//inject fetch and/or console, needed for the nodejs test	
/*
	if (typeof fetch === undefined) window.fetch = p.fetch || fetch
	if (typeof console === undefined) window.console = p.console || console  
*/

	//plugins
	if (_plugins) {
		const self = this
		const load = function(name) {
			import(`./plugins/${name}.js`).then(function(module) {
				_plugins[name] = module[name]
				if (_plugins[name].init) _plugins[name].init(p, self)
			})
		}
		if (Array.isArray(p.plugins)) {
			p.plugins.forEach(n => load(n))
		} else if (typeof p.plugins ==='string') {
			p.plugins.split(',').forEach(n => load(n))
		}
	}
	const processPlugins = function(action, data) {
		for (let p in _plugins) {
			if (_plugins[p][action]) {
				data = _plugins[p][action](data)
			}
		}
		return data
	}

	const Err = {
		ALREADY_INSTANTIATED: 'Crudder can only be instantiated once!',
		BAD_FIELD_DEF: (e) => Err.lit('Bad field definition: {${s}} '+Err.SKIP, e),
		BAD_JOIN_DEF: (e) => Err.lit('Bad join definition: {${s}} '+Err.SKIP, e),
		BAD_PARAM_EXPR: (e) => Err.lit('Unknown expression or operator: {${s}} '+Err.SKIP, e),
		NO_CRYPTOJS: 'CryptoJS not loaded ... ',
		SKIP: ' [..skip]',
		arr: (a, b) => a + ' ► '+ b,
		lit: (e, s) => e.replace(/\$\{s\}/g, s),
		warn: (e) => console.warn('%c ' + e)
	}

	//https://www.php.net/variables.external
	const sanitizeData = function(data) {
		for (let key in data) {
			if (~key.indexOf('.')) {
				const p = data[key]
				const newKey = key.replace(/\./, '&dot;')
				data[newKey] = p
				delete data[key]
			}
		}
	}

	const urlEncode = function(data) {
		let r = ''
		for (let arg in data) {
			r += arg + '=' + encodeURIComponent(data[arg]) + '&'
		}
		return r
	}

	const funcMatcher = {
		ascii: ['|', '%'],
		char: ['|', '>'],
		char_length: ['|', ')'],
		concat: ['|', '!'],
		group_concat: ['|', '¡'],
		initcap: ['|', '`'],
		instr: ['|', '<'],
		left: ['|', '¤'],
		length: ['|', '£'],
		lower: ['|', '&'],
		lpad: ['|', '\\'], 
		ltrim: ['|', '{'],
		replace: ['|', ']'],
		reverse: ['|', '$'],
		right: ['|', '@'],
		rpad: ['|', '-'],
		rtrim: ['|', '}'],
		strcmp: ['|', '('],
		substr: ['|', '*'],
		trim: ['|', ':'],
		upper: ['|', '+'],

		coalesce:['$', '%'],
		count: ['$', '*'],
		find_in_set: ['|', '='],
		md5: ['|', '['],

		abs: ['{', ':'],
		avg: ['{', '%'],
		ceiling: ['{', '&'],
		floor: ['{', '_'],
		max: ['{', '$'],
		min: ['{', ']'],
		mod: ['{', '|'],
		pi: ['{', '§'],
		power: ['{', '!'],
		rand: ['{', '<'],
		round: ['{', '~'],
		sign: ['{', '¤'],
		sqrt: ['{', '\\'],
		sum: ['{', '='],
		truncate: ['{', '*'],

		curdate: [']', '-'],
		curtime: [']', ':'],
		now: [']', ')'],
		unix_timestamp: [']', '¤'],
		datediff: [']', '('],
		date_format: [']', '}'],
		date_trunc: [']', ']'],
		date: [']', '{'],
		hour: [']', '&'],
		minute: [']', '#'],
		day: [']', '~'],
		year: [']', '.'],
		dayname: [']', '*'],
		month: [']', '='],
		monthname: [']', '_'],
		week: [']', '%'],
		weekday: [']', ';'],

		json_extract: ['[', ';'],
		json_query: ['[', '*'],
		json_modify: ['[', '^'],

		as: ['=', '='],
		//distinct: ['$', '#'],
		having: ['$', '&'],
	}

	const funcAliases = {
		average: 'avg',
		character_length: 'char_length',
		ceil: 'ceiling',
		current_date: 'curdate',
		current_time: 'curtime',
		current_timestamp: 'now',
		day_name: 'dayname',
		extract: 'datediff',
		lcase: 'lower',
		//json_array_elements: 'json_array',
		mid: 'substr',
		month_name: 'monthname',
		position: 'instr',
		pow: 'power',
		random: 'rand',
		substring: 'substr',
		string_agg: 'group_concat',
		trunc: 'truncate',
		ucase: 'upper',
	}

	for (let alias in funcAliases) {
		funcMatcher[alias] = funcMatcher[funcAliases[alias]]
	}

	const separator = {
		field: ':=',
		param: '=:',
		paramParam: '±',
		joinFieldParam: '&',
		clause: '@',
		and: '%', 
		or: '$',
		where: '!',
		noob: '/¤/',
		join: '^'
	}

	const exprMatcher = {
		eq: ['|', ':'],
		not: ['|', '|'],
		like: ['{', '}'],
		notLike: ['}', '{'],
		gte: ['*', '('],
		gt: ['*', ')'],
		lte: [')', '*'],
		lt: ['(', '*'],
		regexp: ['(', ')'],
		between: ['^', '|'],
		notBetween: ['|', '^'],
		in: ['~', '|'],
		notIn: ['|', '~'],
		is: ['*', '}'],
		isNot: ['*', '{'],
	}

	const joinTypes = [ 
		{ join: 'j' }, 
		{ leftJoin: 'lj' },
		{ leftOuterJoin: 'loj' },
		{ rightJoin: 'rj' },
		{ rightOuterJoin: 'roj' },
		{ innerJoin: 'ij' },
		{ crossJoin: 'cj' },
		{ fullJoin: 'fj' },
		{ fullOuterJoin: 'foj' }
	]

	const funcMatcherA = Object.keys(funcMatcher)
	const exprMatcherA = Object.keys(exprMatcher)
	const andOrWhere = ['and', 'or', 'where']
	const NULL = 'NULL'
	const clause_identifier = 'c'
	let clause_counter = 0

	const getKey = (o) => Object.keys(o)[0]
	const getValue = (o) => Object.values(o)[0]

	//const fieldNameReg = new RegExp(/^[a-zA-Z_][a-zA-Z0-9_]*$/)
	//const isValidFieldName = (s) => fieldNameReg.test(s)

	const sanitizeFieldValue = function(v) {
		switch (toType(v)) {
			case 'string':
				return v.replace(/,/g, separator.paramParam)
			case 'array':
				return v.map(String).join(separator.noob)
					.replace(/,/g, separator.paramParam)
					.split(separator.noob)
					.toString()
					.replace(/,/g, separator.param)
			case 'null':
				return NULL
			default:
				return v.toString()
		}
	}

	const parseField = function(fieldDef) {
		const name = getKey(fieldDef)
		if (!name) return fieldDef
		if (fieldDef[name] instanceof Object === false ) {
			//regular field
			if (typeof fieldDef === 'string') {
				return fieldDef
			}
			//probably alias
			if (typeof fieldDef === 'object') {
				const op = funcMatcher['as']
				let value = getValue(fieldDef)
				value = sanitizeFieldValue(value)
				return op[0] + name + op[1] + separator.field + value
			}
			return fieldDef //raise error here?
		} else {
			const op = funcMatcher[getKey(fieldDef[name])]
			if (op) {
				let value = getValue(fieldDef[name])
				value = sanitizeFieldValue(value)
				return op[0] + name + op[1] + separator.field + value
			} else {
				//skip the field
				const fieldInfo = Err.arr(name, getKey(fieldDef[name]))
				Err.warn( Err.BAD_FIELD_DEF(fieldInfo) )
				return fieldDef
			}
		}
	}

	const parseFields = function(fieldDefs) {
		let parsedFields = []
		for (let name in fieldDefs) {
			parsedFields.push( parseField(fieldDefs[name]) )
		}
		return parsedFields
	}

	const parseParam = function(param) {
		const name = getKey(param)
		//name
		if (!name) return param
		if (param[name] instanceof Object === false) {
			if (!funcMatcher[getKey(param)]) {
				return param
			}
		}
		const keys = Object.keys(param)
		//expr
		if (keys.length === 1) {
			const op = exprMatcher[getKey(param[name])]
			if (op) {
				let value = getValue(param[name])
				//null, undefined or an expr resulting in undefined
				if (!value) value = NULL
				return { [op[0] + name + op[1]]: typeof value === 'string' ? value : value.toString() }
			} else if (typeof param[name] === 'object') {
				let test = parseField(param)
				test = test.split(separator.field)
				return { [test[0]] : test[1] }
			} else  {
				//skip the param 
				Err.warn( Err.BAD_PARAM_EXPR( getKey(param[name]) ))
				return NULL //!?
			}
		} 
		//"claused" expr
		if (keys.length === 2 && !funcMatcher[name]) {
			return parseParam({ [name]: getValue(param) })
		}
		//clause
		clause_counter++
		const n = clause_identifier + clause_counter
		const v = Object.values(param)
		const order = ~funcMatcherA.indexOf(keys[0]) && ~exprMatcherA.indexOf(keys[1]) ? [0,1] : [1,0]
		const func = parseField({ [n]:{ [keys[order[0]]]: v[order[0]] }})
		const p = parseParam({ [n]:{ [keys[order[1]]]: v[order[1]] }})
		const expr = getKey(p) + separator.clause + getValue(p)
		return { [n]: func + separator.clause + expr }
	}	

	const parseParams = function(data) {
		clause_counter = 0
		const parsedData = {}
		for (let param in data) {
			if (!~andOrWhere.indexOf(param)) {
				const p = parseParam({ [param]: data[param] })
				parsedData[getKey(p)] = getValue(p)
			} else {
				const aowData = data[param]
				const op = separator[param]
				for (let i=0, l=aowData.length; i<l; i++) {
					const p = parseParam(aowData[i])
					parsedData[ op[0] + getKey(p) ] = getValue(p)
				}
			}
		}
		return parsedData
	}

	//joins
	const joinParam = function(id, table, on, fields) {
		const f = fields ? separator.field + 'f' + separator.param + fields : '' 
		const o = on ? separator.field + 'o' + separator.param + on : ''
		return separator.join + id
			+ separator.field + 't'  
			+ separator.param + table 
			+ o 
			+ f
	}
	const parseJoin = function(join, prefix, data) {
		const check = function(j) {
			if (!j.table) {
				Err.warn( Err.BAD_JOIN_DEF('Missing table definition') )
				return false
			}
			if ((j.on && !Array.isArray(j.on)) || (j.on && j.on.length !== 2)) {
				Err.warn( Err.BAD_JOIN_DEF('Bad "on" definition') )
				return false
			}
			return true
		}
		const getFields = function(f) {
			let fields = ''
			if (f) {
				if (f.constructor === Array) {
					fields = parseFields(f)
					fields = fields === 'string' ? fields : fields.toString()
					fields = fields.replace(/=/g, separator.joinFieldParam) //!!
				} else {
					fields = f.split(',').map(s => s.trim()).join(',')
				}
			}
			return fields
		}
		if (typeof join === 'object') {
			if (Array.isArray(join)) {
				let count = 1
				for (let o in join) {
					const j = join[o]
					if (check(j)) {
						if (data.__join !== '')	data.__join += separator.clause
						data.__join += joinParam( prefix+count, j.table, j.on ? j.on.join(',') : '', getFields(j.fields) ) 
					}
					count++
				}
			} else {
				if (check(join)) data.__join = joinParam( prefix+'1', join.table, join.on ? join.on.join(',') : '', getFields(join.fields) )
			}
		} 
	}

	const parseSelectParams = function(data, selectParams) {
		if (selectParams) {
			if (selectParams.limit) data.__limit = selectParams.limit
			if (selectParams.offset) data.__offset = selectParams.offset

			//orderBy
			if (selectParams.orderBy) {
				data.__orderBy = ''
				switch (toType(selectParams.orderBy)) {
					case 'object':
						data.__orderBy += selectParams.orderBy.field
						if (selectParams.orderBy.order) data.__orderBy += ' '+selectParams.orderBy.order
						break
					case 'array':
						selectParams.orderBy.forEach(function(o) {
							if (data.__orderBy !== '') data.__orderBy +=','
							if (typeof o === 'object') {
								data.__orderBy += o.field 
								if (o.order) data.__orderBy += ' '+o.order
							} else {
								data.__orderBy += o
							}
						})
						break 
					case 'string':
						data.__orderBy += selectParams.orderBy
						break
					default:
						break
				}
			}

			//groupBy
			if (selectParams.groupBy) {
				data.__groupBy = ''
				switch (toType(selectParams.groupBy)) {
					case 'object':
						data.__groupBy += selectParams.groupBy.field
						if (selectParams.groupBy.order) data.__groupBy += ' '+selectParams.groupBy.order
						break
					case 'string':
						data.__groupBy += selectParams.groupBy
						break
					default:
						break
				}
			}

			//fields
			if (selectParams.fields) {
				if ( selectParams.fields.constructor === Array) {
					const fields = parseFields(selectParams.fields)
					data.__fields = typeof fields === 'string' ? fields : fields.toString()
				} else {
					data.__fields = selectParams.fields.split(',').map(s => s.trim()).join(',')
				}
			}

			//joins
			joinTypes.forEach(function(j) {
				const key = getKey(j)
				if (selectParams[key]) {
					data.__join = data.__join  || ''
					parseJoin(selectParams[key], getValue(j), data)
				}
			})

			if (selectParams.having) data.__having = parseParams( selectParams.having )
			if (selectParams.primaryKey) data.__primary = selectParams.primaryKey
		}
		return data
	}

	const decrypt = function(data) {
		if (!window.CryptoJS || !window.CryptoJS.enc) {
			console.warn( Err.NO_CRYPTOJS )
			return data
		}
		const encrypted = data.data
		const salt = CryptoJS.enc.Hex.parse(data.salt)
		const iv = CryptoJS.enc.Hex.parse(data.iv)
		const key = CryptoJS.PBKDF2(_token, salt, { hasher: CryptoJS.algo.SHA512, keySize: 64/8, iterations: 99 })
		const decrypted = CryptoJS.AES.decrypt(encrypted, key, { iv: iv })
		const rawText = decrypted.toString(CryptoJS.enc.Utf8)
		return JSON.parse(rawText)
	}

	const process = function(data) {
		const isGetter = ~['get', 'count', 'prepared'].indexOf(data.__action)
		return new Promise( (resolve, reject) => {
			data = processPlugins('beforeFetch', data)
			if (!data.__action) {
				resolve( data )
				return
			}
			const body = urlEncode(data)
			fetch(_host + _api_path + _api_file, { 
				method: 'POST',
				headers: _headers,
				body: body
			}).then(r => r.text()).then(text => {
				try {	
					let json = JSON.parse(text)
/*					
					//json = processPlugins('afterFetch', json)
					processPlugins('afterFetch', json)

					if (json.error && _reject_on_error)	reject(_encrypt && isGetter ? decrypt(json) : json)
					resolve(_encrypt && isGetter ? decrypt(json) : json)
*/
					if (json.error && _reject_on_error)	reject( processPlugins('afterFetch', json) )
					resolve( processPlugins('afterFetch', json) )

				} catch(e) {
					reject(text)
				}
			}).catch( (error) => {
				reject( JSON.parse(error) )
			})
		})
	}

	const getToken = function() {
		console.log('get token')
		return new Promise(function(resolve, reject) {
			if (_token) {
				resolve( _token )
			} else {
				window.fetch(_host + _api_path + _api_file, { 
					method: 'POST',
					headers: _headers,
					body: '__action=init'
				}).then(r => r.json()).then(res => {
					const name = 'check'
					const get = function() {
						const value = `; ${document.cookie}`;
						const parts = value.split(`; ${name}=`);
						if (parts.length === 2) return parts.pop().split(';').shift()
					}
					setTimeout(function() {
						const test = get()//document.cookie.match('(^|;)\\s*' + 'check' + '\\s*=\\s*([^;]+)')?.pop() || ''
					//document.cookie = 'check=; Max-Age=0; path=/; domain=' + location.host;
						console.log(test)
						console.log(res)
					})
					//_token = res.t
					resolve( _token )
				}).catch(function(error) {
					reject( error )
				})
			}
		})
	}
	if (_encrypt && !_token) getToken()

	const get_method = function(table, whereParams, selectParams, no_exec) {
		let data = whereParams || {}
		data = parseParams(data)
		data.__action = 'get'
		if (_encrypt) data.__crypt = true
		if (typeof table === 'string') {
			data.__table = table
		} else {
			data.__table = getKey(table)
			data.__fields = table[data.__table].toString()
		}
		Object.assign({}, data, parseSelectParams(data, selectParams) )
		return !no_exec ? process(data) : data
	}

	const getone_method = function(table, whereParams, selectParams) {
		selectParams = selectParams || {}
		selectParams.limit = 1
		return new Promise((resolve) => {
			get_method(table, whereParams, selectParams ).then(data => {
				resolve(data.error ? data : data[0])
			})
		})
	}

	const count_method = function(table, whereParams) {
		return new Promise((resolve) => {
			const data = get_method(table, whereParams, {}, true)
			data.__action = 'count'
			process(data).then(res => resolve(res[0]) )
		})
	}

	const delete_method = function(table, deleteParams) {
		let data = deleteParams || {}
		data = parseParams(data)
		data.__action = 'delete'
		data.__table = table
		return process(data)
	}

	const update_method = function(table, updateParams) {
		let data = updateParams || {}
		data = parseParams(data)
		data.__action = 'update'
		data.__table = table
		return process(data)
	}

	const insert_method = function(table, insertParams) {
		let data = insertParams || {}
		data.__action = 'insert'
		data.__table = table
		return process(data)
	}

	const describe_method = function(table) {
		const data = {}
		data.__action = 'describe'
		data.__table = table
		return process(data)
	}

	const tables_method = function() {
		const data = {}
		data.__action = 'tables'
		return process(data)
	}

	const prepared_method = function(fnName, params) {
		let data = params || {}
		if (_encrypt && _token) data.__crypt = true
		sanitizeData(data)
		data.__action = 'prepared'
		data.__table = fnName
		return process(data)
	}

	const encrypt_method = function(encrypt) {
		_encrypt = encrypt
	}

	//reveal function names and aliases
	if (window.Crudder) window.Crudder.prototype.parseValues = {
		funcMatcher: funcMatcher,
		funcAliases: funcAliases
	}
		
	//redeclare self into below exception
	window.Crudder = function() {
		throw new Error(Err.ALREADY_INSTANTIATED)
	}

	const _export = {
		read: get_method,
		get: get_method,
		readOne: getone_method,
		getOne: getone_method,
		prepared: prepared_method,
		describe: describe_method,
		tables: tables_method,
		count: count_method,
		getToken: getToken
	}

	//include a readonly settings object
	Object.assign(_export, {
		settings: {
			host: _host,
			serverPath:  _api_path + _api_file,
			encrypt: _encrypt
		}
	})

	if (_insert) Object.assign(_export, {
		create: insert_method,
		insert: insert_method
	})
	if (_delete) Object.assign(_export, {
		delete: delete_method,
		remove: delete_method
	})
	if (_update) Object.assign(_export, {
		update: update_method
	})
	if (_encrypt) Object.assign(_export, {
		encrypt: encrypt_method
	})

	return _export
}

if (typeof module === 'object' && module && typeof module.exports === 'object') {
	module.exports = Crudder
} else {
	window.Crudder = Crudder
}

//end of strict 
}(this));



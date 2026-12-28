/**
 * Crudder client
 *
 * (c) 2019- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
 * Crudder.js is es6/es2015 compatible
 * plugins 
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
	const _plugins = p.plugins ? p.plugins : false
	const _plugins_exports = {}

	const _console_raw_response = false || p.console_raw_response
	const _console_get_data = false || p.console_get_data

	const _self = this

	const _headers = {
		'Accept': 'application/json, text/plain, application/crudder',
		'Content-Type': 'application/x-www-form-urlencoded'
	}

	const Err = {
		ALREADY_INSTANTIATED: 'Crudder can only be instantiated once!',
		BAD_FIELD_DEF: (e) => Err.lit('Bad field definition: { ${s} } ' + Err.SKIP, e),
		BAD_OPERATOR_DEF: (e) => Err.lit('Bad operator definition: { ${s} } ' + Err.SKIP, e),
		BAD_JOIN_DEF: (e) => Err.lit('join: ${s} ' + Err.SKIP, e),
		BAD_PARAM_EXPR: (e) => Err.lit('Unknown expression or operator: { ${s} } ' + Err.SKIP, e),
		SKIP: ' [..skip]',
		arr: (a, b) => a + ' -> '+ b,
		lit: (e, s) => e.replace(/\$\{s\}/g, s),
	}

	const initPlugins = function() {
		const _settings = { 
			describe() { return describe_method },
			get() { return get_method },
			prepared() { return prepared_method },
			process() { return process },
			processPlugins() { return processPlugins },
			tables() { return tables_method }, 
			settings: {
				headers: _headers,
				host: _host,
				api_path: _api_path,
				api_file: _api_file,
			}
		}
		return new Promise(resolve => {
			for (const [i, plugin] of _plugins.entries()) {
				if (plugin.init) plugin.init(p, Object.assign({}, _settings))
				_plugins_exports[plugin.name] = plugin.export
				if (i === _plugins.length - 1) {
					resolve(true) 
				}
			}
		})
	}
	if (_plugins) initPlugins().then(function() {
		_self._plugins_ready = true
	})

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
		format_bytes: ['$', ':'],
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
		date: [']', '{'],
		datediff: [']', '('],
		date_format: [']', '}'],
		date_trunc: [']', ']'],
		day: [']', '~'],
		dayname: [']', '*'],
		dayofyear: [']', '\\'],
		hour: [']', '&'],
		minute: [']', '#'],
		month: [']', '='],
		monthname: [']', '_'],
		now: [']', ')'],
		second: [']', '!'],
		unix_timestamp: [']', '¤'],
		week: [']', '%'],
		weekday: [']', ';'],
		year: [']', '.'],

		json_extract: ['[', ';'],
		json_query: ['[', '*'],
		json_modify: ['[', '^'],

		as: ['=', '='],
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
		char_index: 'instr',
		pow: 'power',
		random: 'rand',
		substring: 'substr',
		string_agg: 'group_concat',
		trunc: 'truncate',
		ucase: 'upper',
	}

	for (const alias in funcAliases) {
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
			//perhaps function
			const op = funcMatcher[getKey(fieldDef[name])]
			if (op) {
				let value = getValue(fieldDef[name])
				value = sanitizeFieldValue(value)
				return op[0] + name + op[1] + separator.field + value
			} else {
				//case when here
				const fieldInfo = Err.arr(name, getKey(fieldDef[name]))
				return { parseError: Err.BAD_FIELD_DEF(fieldInfo) }
			}
		}
	}

	const parseFields = function(fieldDefs, data) {
		let parsedFields = []
		for (const name in fieldDefs) {
			const pf = parseField(fieldDefs[name])
			if (pf && !pf.parseError) {
				parsedFields.push( parseField(fieldDefs[name]) )
			} else {
				data.parseError = pf.parseError
			}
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
			} else { 
				const fieldInfo = Err.arr(name, getKey(param[name])) 
				return { parseError: Err.BAD_OPERATOR_DEF(fieldInfo) }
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
				if (toType(aowData) === 'array') {
					for (let i=0, l=aowData.length; i<l; i++) {
						const p = parseParam(aowData[i])
						parsedData[ op[0] + getKey(p) ] = getValue(p)
					}
				} else {
					Object.keys(aowData).forEach(function(key) {
						const p = parseParam({ [key]: aowData[key] })
						parsedData[ op[0] + getKey(p) ] = getValue(p)
					})
				}
			}
		}
		return parsedData
	}

	//joins
	const joinParam = function(id, join, fields) {
		const f = fields ? separator.field + 'f' + separator.param + fields : '' 
		const o = join.on ? separator.field + 'o' + separator.param + join.on.join(',') : ''
		const u = join.using ? separator.field + 'u' + separator.param + join.using.toString() : ''
		return separator.join + id
			+ separator.field + 't'  
			+ separator.param + join.table
			+ o + u
			+ f
	}

	const parseJoin = function(join, prefix, data) {
		const check = function(j) {
			if (!j || !j.table) {
				return { parseError: Err.BAD_JOIN_DEF('a `table` is required') }
			}
			if ((j.on && !Array.isArray(j.on)) || (j.on && j.on.length !== 2)) {
				return { parseError: Err.BAD_JOIN_DEF('`on` must be an array containing two field references') }
			}
			if (j.using !== undefined) {
				if (j.on || prefix === 'cj') {
					return { parseError: Err.BAD_JOIN_DEF('`using` cannot be combined with `on` or `crossJoin`') }
				}
				const columns = Array.isArray(j.using) ? j.using : [j.using]
				if (!columns.length || !columns.every(c => typeof c === 'string' && /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(c))) {
					return { parseError: Err.BAD_JOIN_DEF('`using` requires one or more column names') }
				}
			}
			if (['j','cj'].indexOf(prefix) === -1 && !j.on && !j.using) {
				const joinType = getKey(joinTypes.find(x => getValue(x) === prefix))
				return { parseError: Err.BAD_JOIN_DEF('`on` or `using` required when using `' + joinType + '`') }
			}
			return true
		}
		const getFields = function(f) {
			let fields = '' //let ok
			if (f) {
				if (f.constructor === Object) f = [f]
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
			const joins = Array.isArray(join) ? join : [join]
			for (let i = 0; i < joins.length; i++) {
				const j = joins[i]
				const c = check(j)
				if (c.parseError) {
					data.parseError = c.parseError
					return
				}
				if (data.__join !== '') data.__join += separator.clause
				data.__join += joinParam(prefix + (i + 1), j, getFields(j.fields))
			}
		} 
	}

	const parseSelectParams = function(data, selectParams) {
		if (selectParams) {
			if (selectParams.limit) data.__limit = selectParams.limit
			if (selectParams.offset) data.__offset = selectParams.offset
			//distinct
			if (selectParams.distinct) {
				data.__distinct = selectParams.distinct
			}
			//orderBy
			if (selectParams.orderBy) {
				data.__orderBy = ''
				switch (toType(selectParams.orderBy)) {
					case 'object':
						data.__orderBy += selectParams.orderBy.field ? selectParams.orderBy.field : getKey(selectParams.orderBy)
						if (selectParams.orderBy.order) {
							data.__orderBy += ' ' + selectParams.orderBy.order
						} else {
							if (getValue(selectParams.orderBy)) data.__orderBy += ' ' + getValue(selectParams.orderBy)
						}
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
						if (selectParams.groupBy.order) data.__groupBy += ' ' + selectParams.groupBy.order
						break
					case 'string':
						data.__groupBy += selectParams.groupBy
						break
					case 'array' :
						data.__groupBy += selectParams.groupBy.toString()
						break
					default:
						break
				}
			}
			//having
			if (selectParams.having) {
				data.__having = ''
				const params = parseParams( selectParams.having )
				for (const [fieldDef, val] of Object.entries(params)) {
					if (data.__having) data.__having += separator.field
					data.__having += `${fieldDef}${separator.param}${val}`
				}
			}
			//fields
			if (selectParams.fields) {
				if (selectParams.fields.constructor === Object) selectParams.fields = [selectParams.fields]
				if ( selectParams.fields.constructor === Array) {
					const fields = parseFields(selectParams.fields, data)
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
			if (selectParams.primaryKey) data.__primary = selectParams.primaryKey
		}
		return data
	}

	const processPlugins = function(action, data) {
		return new Promise(resolve => {
			if (!_plugins) return resolve(data)
			const process = function() {
				const tp = action === 'afterFetch' ? _plugins.slice().reverse() : _plugins.slice()
				for (const [i, plugin] of tp.entries()) { //_plugins.entries()) {
					if (plugin[action]) {
						//return plugin[action](data, _self).then(function(pdata) {
						plugin[action](data, _self).then(function(pdata) {
							return resolve(pdata)
/*
							console.log(name, pdata)
							if (!pdata.__action) {
								return resolve(pdata)
							} else {
								data = pdata
								if (name === last) return resolve(data)
							}
*/
						})
					} else {
						if (i === tp.length -1) {
							return resolve(data)
						}
					}
				}
			}
			const test = function() {
				if (!_self._plugins_ready) {
					setTimeout(() => test(), 2)
				} else {
					process()
				}
			}
			test()
		})
	}

	const process = function(data, silent) {
		return new Promise( (resolve, reject) => {
			if (typeof data === 'object' && data.parseError) {
				resolve({ parseError: data.parseError })
				return
			}
			processPlugins('beforeFetch', data).then(function(bdata) {
				if (!bdata.__action) {
					return resolve( processPlugins('afterFetch', bdata) )
				} else {
					fetch(_host + _api_path + _api_file, { 
						method: 'POST',
						headers: _headers,
						body: urlEncode(data)
					}).then(r => r.text()).then(text => {
						try {	
							if (_console_raw_response && !silent) console.log( JSON.parse(text) )
							let json = JSON.parse(text) //let ok
							if (json.error && _reject_on_error)	return reject( processPlugins('afterFetch', json) )
							resolve( processPlugins('afterFetch', json) )
						} catch(e) {
							console.log('reject', e)
							reject(text)
						}
					}).catch( (error) => {
						console.log(error)
						reject( JSON.parse(error) )
					})
				}
			})
		})
	}

	const preProcess = function(data) {
		return new Promise( (resolve) => {
			processPlugins('beforeParse', data).then(function(bdata) {
				processPlugins('afterParse', bdata).then(function(adata) {
					resolve( process(adata) )
				})
			})
		})
	}

	const get_method = function(table, whereParams, selectParams, no_exec) {
		let data = whereParams || {} //let ok
		data = parseParams(data)
		data.__action = 'get'
		if (typeof table === 'string') {
			data.__table = table
		} else {
			data.__table = getKey(table)
			data.__fields = table[data.__table].toString()
		}
		Object.assign({}, data, parseSelectParams(data, selectParams) )
		if (_console_get_data) console.log(data)
		return !no_exec ? preProcess(data) : data
	}

	const getone_method = function(table, whereParams, selectParams) {
		selectParams = selectParams || {}
		selectParams.limit = 1
		return new Promise((resolve) => {
			get_method(table, whereParams, selectParams ).then(data => {
				resolve(data.error || data.constructor === Object ? data : data[0] || {})
			})
		})
	}

	const count_method = function(table, whereParams, countParams) {
		return new Promise((resolve) => {
			const data = get_method(table, whereParams, {}, true)
			data.__action = 'count'
			if (countParams && countParams.field)	data.__fields = countParams.field
			if (countParams && countParams.distinct) data.__distinct = countParams.distinct	
			preProcess(data).then(res => resolve(res[0]) )
		})
	}

	const delete_method = function(table, deleteParams) {
		let data = deleteParams || {}
		data = parseParams(data)
		data.__action = 'delete'
		data.__table = table
		return preProcess(data)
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
		return preProcess(data)
	}

	const describe_method = function(table) {
		const data = {}
		data.__action = 'describe'
		data.__table = table
		return preProcess(data)
	}

	const tables_method = function() {
		const data = {}
		data.__action = 'tables'
		return preProcess(data)
	}

	const prepared_method = function(fnName, params) {
		let data = params || {}
		sanitizeData(data)
		data.__action = 'prepared'
		data.__table = fnName
		return preProcess(data)
	}

	//reveal essentials
	if (window.Crudder) window.Crudder.prototype.instance = {
		settings: {
			host: _host,
			api_path: _api_path,
			api_file: _api_file,
			headers: _headers,
			insert: _insert,
			update: _update,
			delete: _delete,
			plugins: _plugins,
			reject_on_error: _reject_on_error,
			console_get_data: _console_get_data,
			console_raw_response: _console_raw_response,
		},
		funcMatcher: funcMatcher,
		funcAliases: funcAliases,
		processPlugins: processPlugins
	}
		
	//redeclare self into below exception
	window.Crudder = function() {
		throw new Error(Err.ALREADY_INSTANTIATED)
	}

	const _export = {
		read: get_method,
		get: get_method,
		select: get_method,
		readOne: getone_method,
		getOne: getone_method,
		selectOne: getone_method,
		prepared: prepared_method,
		describe: describe_method,
		tables: tables_method,
		count: count_method,
	}

	//include a readonly settings object
	Object.assign(_export, {
		settings: {
			host: _host,
			serverPath:  _api_path + _api_file,
			supported_functions: Object.keys(funcMatcher),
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

	if (_plugins) Object.assign(_export, {
		plugins: _plugins_exports
	})

	return _export
}

if (typeof module === 'object' && module && typeof module.exports === 'object') {
	module.exports = Crudder
} else {
	if (window) window.Crudder = Crudder
}

}(this));


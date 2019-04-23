var _typeof = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function (obj) { return typeof obj; } : function (obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; };

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

/**
 * crudder es6 client 
 *
 * @copyright Copyright (c) 2019 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

(function (window) {
	'use strict';

	var _crudder = function crudder(p) {
		p = p || {};
		var _host = p.host || '';
		var _api_path = p.api_path || 'api/';
		var _api_file = 'crudder.php';
		var _readonly = p.readonly || false;
		var _encrypt = p.encrypt || false;
		var _token = p.token || undefined;

		//inject fetch and/or console, needed for the nodejs test	
		if (typeof fetch === 'undefined') window.fetch = p.fetch || fetch;
		if (typeof console === 'undefined') window.console = p.console || console;

		var Err = {
			ALREADY_INSTANTIATED: 'crudder can only be instantiated once!',
			BAD_FIELD_DEF: function BAD_FIELD_DEF(e) {
				return Err.lit('Bad field definition: {${s}} ..Skip', e);
			},
			arr: function arr(a, b) {
				return a + ' ► ' + b;
			},
			lit: function lit(e, s) {
				return e.replace(/\$\{s\}/g, s);
			},
			warn: function warn(e) {
				return console.warn('%c ' + e, 'color: brown');
			} //coverage?
		};

		var sanitizeData = function sanitizeData(data) {
			for (var key in data) {
				if (~key.indexOf('.')) {
					var _p = data[key];
					var newKey = key.replace(/\./, '&dot;');
					data[newKey] = _p;
					delete data[key];
				}
			}
		};

		var urlEncode = function urlEncode(data) {
			var r = '';
			for (var arg in data) {
				r += arg + '=' + encodeURIComponent(data[arg]) + '&';
			}
			return r;
		};

		var funcMatcher = {
			distinct: ['$', '#'],
			having: ['$', '&'],
			cast: ['$', '='],
			count: ['$', '*'],

			ascii: ['|', '%'],
			char: ['|', '>'],
			char_length: ['|', ')'],
			length: ['|', '£'],
			concat: ['|', '!'],
			rpad: ['|', '-'],
			lpad: ['|', '_'],
			trim: ['|', ':'],
			rtrim: ['|', '}'],
			ltrim: ['|', '{'],
			left: ['|', '¤'],
			right: ['|', '@'],
			upper: ['|', '+'],
			lower: ['|', '&'],
			replace: ['|', ']'],
			reverse: ['|', '['],
			strcmp: ['|', '('],
			substr: ['|', '*'],
			instr: ['|', '<'],

			abs: ['{', ':'],
			min: ['{', ']'],
			max: ['{', '['],
			round: ['{', '~'],
			sum: ['{', '='],
			floor: ['{', '_'],
			ceiling: ['{', '&'],
			avg: ['{', '%'],
			power: ['{', '!'],
			sqrt: ['{', '\\'],
			truncate: ['{', '*'],
			rand: ['{', '<'],
			sign: ['{', '¤'],

			curdate: ['[', '-'],
			curtime: ['[', ':'],
			now: ['[', ')'],
			unix_timestamp: ['[', '¤'],
			datediff: ['[', '('],
			date_format: ['[', '}'],
			date: ['[', '{'],
			hour: ['[', '&'],
			day: ['[', '~'],
			year: ['[', '.'],
			dayname: ['[', '*'],
			month: ['[', '='],
			monthname: ['[', '_'],
			week: ['[', '%'],
			weekday: ['[', ';'],

			sql: ['=', '=']
		};

		var funcAliases = {
			'character_length': 'char_length',
			'ceil': 'ceiling',
			'current_date': 'curdate',
			'current_time': 'curtime',
			'current_timestamp': 'now',
			'lcase': 'lower',
			'ucase': 'upper',
			'random': 'rand',
			'trunc': 'truncate',
			'position': 'instr',
			'substring': 'substr'
		};
		for (var alias in funcAliases) {
			funcMatcher[alias] = funcMatcher[funcAliases[alias]];
		}

		var separator = {
			field: ':=',
			param: '=:',
			clause: '@',
			and: '£',
			or: '$',
			where: '!'
		};

		var paramMatcher = {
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
			notIn: ['|', '~']
		};

		var funcMatcherA = Object.keys(funcMatcher);
		var paramMatcherA = Object.keys(paramMatcher);
		var andOrWhere = ['and', 'or', 'where'];
		var getKey = function getKey(o) {
			return Object.keys(o)[0];
		};
		var getValue = function getValue(o) {
			return Object.values(o)[0];
		};
		var clause_identifier = 'c';
		var clause_counter = 0;

		var parseField = function parseField(fieldDef) {
			var name = getKey(fieldDef);
			if (!name) return fieldDef;
			if (fieldDef[name] instanceof Object == false) {
				return fieldDef;
			} else {
				var op = funcMatcher[getKey(fieldDef[name])];
				if (op) {
					var value = getValue(fieldDef[name]);
					//we can expect a string, an array or a null
					value = typeof value === 'string' ? value : !!value ? value.toString() : 'NULL';
					value = value.replace(/,/g, separator.param);
					return op[0] + name + op[1] + separator.field + value;
				} else {
					//skip the field
					var fieldInfo = Err.arr(name, getKey(fieldDef[name]));
					Err.warn(Err.BAD_FIELD_DEF(fieldInfo));
					return fieldDef;
				}
			}
		};

		var parseFields = function parseFields(fieldDefs) {
			var parsedFields = [];
			for (var name in fieldDefs) {
				parsedFields.push(parseField(fieldDefs[name]));
			}
			return parsedFields;
		};

		var parseParam = function parseParam(param) {
			var name = getKey(param);
			//name
			if (!name) return param;
			if (param[name] instanceof Object == false) {
				return param;
			}
			//expr
			if (Object.keys(param).length === 1) {
				var op = paramMatcher[getKey(param[name])];
				var value = getValue(param[name]);
				//null, undefined or an expr resulting in undefined
				if (!value) value = 'NULL';
				return _defineProperty({}, op[0] + name + op[1], typeof value === 'string' ? value : value.toString());
			}
			//clause
			clause_counter++;
			var n = clause_identifier + clause_counter;
			var k = Object.keys(param);
			var v = Object.values(param);
			var order = ~funcMatcherA.indexOf(k[0]) && ~paramMatcherA.indexOf(k[1]) ? [0, 1] : [1, 0];
			var func = parseField(_defineProperty({}, n, _defineProperty({}, k[order[0]], v[order[0]])));
			var p = parseParam(_defineProperty({}, n, _defineProperty({}, k[order[1]], v[order[1]])));
			var expr = getKey(p) + separator.clause + getValue(p);
			return _defineProperty({}, n, func + separator.clause + expr);
		};

		var parseParams = function parseParams(data) {
			clause_counter = 0;
			var parsedData = {};
			for (var param in data) {
				if (!~andOrWhere.indexOf(param)) {
					var _p2 = parseParam(_defineProperty({}, param, data[param]));
					parsedData[getKey(_p2)] = getValue(_p2);
				} else {
					var aowData = data[param];
					var op = separator[param];
					for (var i = 0, l = aowData.length; i < l; i++) {
						var _p3 = parseParam(aowData[i]);
						parsedData[op[0] + getKey(_p3)] = getValue(_p3);
					}
				}
			}
			return parsedData;
		};

		var parseSelectParams = function parseSelectParams(data, selectParams) {
			if (selectParams) {
				if (selectParams.limit) data.__limit = selectParams.limit;
				if (selectParams.offset) data.__offset = selectParams.offset;
				//{ orderBy: { field: , order: }}
				if (selectParams.orderBy) {
					if (_typeof(selectParams.orderBy) === 'object') {
						data.__orderBy = selectParams.orderBy.field;
						if (selectParams.orderBy.order) data.__orderBy += ' ' + selectParams.orderBy.order;
					} else {
						data.__orderBy = selectParams.orderBy;
					}
				}
				if (selectParams.fields) {
					if (selectParams.fields.constructor === Array) {
						var fields = parseFields(selectParams.fields);
						data.__fields = typeof fields === 'string' ? fields : fields.toString();
					} else {
						data.__fields = selectParams.fields.split(',').map(function (s) {
							return s.trim();
						}).join(',');
					}
				}
				if (selectParams.having) data.__having = parseParams(selectParams.having);
				if (selectParams.primaryKey) data.__primary = selectParams.primaryKey;
			}
			return data;
		};

		var getToken = function getToken() {
			return new Promise(function (resolve, reject) {
				if (_token) {
					resolve(_token);
				} else {
					process({ __action: 'init' }).then(function (r) {
						_token = r.token;
						resolve(_token);
					}).catch(function (error) {
						reject(error);
					});
				}
			});
		};

		var decrypt = function decrypt(data) {
			var encrypted = data.data;
			var salt = CryptoJS.enc.Hex.parse(data.salt);
			var iv = CryptoJS.enc.Hex.parse(data.iv);
			var key = CryptoJS.PBKDF2(_token, salt, { hasher: CryptoJS.algo.SHA512, keySize: 64 / 8, iterations: 99 });
			var decrypted = CryptoJS.AES.decrypt(encrypted, key, { iv: iv });
			var rawText = decrypted.toString(CryptoJS.enc.Utf8);
			return JSON.parse(rawText);
		};

		var process = function process(data) {
			var isGetter = ~['get', 'count', 'prepared'].indexOf(data.__action);
			return new Promise(function (resolve, reject) {
				var body = urlEncode(data);
				window.fetch(_host + _api_path + _api_file, {
					method: 'POST',
					headers: {
						'Accept': 'application/json, text/plain, */*',
						'Content-Type': 'application/x-www-form-urlencoded'
					},
					body: body
				}).then(function (r) {
					return r.text();
				}).then(function (text) {
					try {
						var json = JSON.parse(text);
						resolve(_encrypt && isGetter ? decrypt(json) : json);
					} catch (e) {
						reject(text);
					}
				}).catch(function (error) {
					reject(JSON.parse(error));
				});
			});
		};

		var get_method = function get_method(table, data, selectParams, no_exec) {
			if (!data) data = {};
			data = parseParams(data);
			data.__action = 'get';
			if (_encrypt && _token) data.__crypt = true;
			if (typeof table == 'string') {
				data.__table = table;
			} else {
				data.__table = getKey(table);
				data.__fields = table[data.__table].toString();
			}
			Object.assign({}, data, parseSelectParams(data, selectParams));
			return !no_exec ? process(data) : data;
		};

		var getone_method = function getone_method(table, data, selectParams) {
			selectParams = selectParams || {};
			selectParams.limit = 1;
			return new Promise(function (resolve, reject) {
				get_method(table, data, selectParams).then(function (data) {
					resolve(data.error ? data : data[0]);
				});
			});
		};

		var count_method = function count_method(table, params) {
			return new Promise(function (resolve, reject) {
				var data = get_method(table, params, {}, true);
				data.__action = 'count';
				process(data).then(function (res) {
					return resolve(res[0]);
				});
			});
		};

		var delete_method = function delete_method(table, data) {
			data = parseParams(data);
			data.__action = 'delete';
			data.__table = table;
			return process(data);
		};

		var update_method = function update_method(table, data) {
			data = parseParams(data);
			data.__action = 'update';
			data.__table = table;
			return process(data);
		};

		var insert_method = function insert_method(table, data) {
			data.__action = 'insert';
			data.__table = table;
			return process(data);
		};

		var describe_method = function describe_method(table) {
			var data = {};
			data.__action = 'describe';
			data.__table = table;
			return process(data);
		};

		var prepared_method = function prepared_method(fnName, data) {
			if (!data) data = {};
			if (_encrypt && _token) data.__crypt = true;
			sanitizeData(data);
			data.__action = 'prepared';
			data.__table = fnName;
			return process(data);
		};

		//redeclare self into below exception
		_crudder = function crudder() {
			throw new Error(Err.ALREADY_INSTANTIATED);
			return false;
		};

		//declaring the exports as consts is mostly for satisfying jshint and "bad line break"
		var export_readonly = {
			getToken: getToken,
			read: get_method,
			get: get_method,
			getOne: getone_method,
			readOne: getone_method,
			prepared: prepared_method,
			describe: describe_method,
			count: count_method
		};
		var export_full = {
			getToken: getToken,
			create: insert_method,
			insert: insert_method,
			read: get_method,
			get: get_method,
			getOne: getone_method,
			readOne: getone_method,
			update: update_method,
			delete: delete_method,
			remove: delete_method,
			prepared: prepared_method,
			describe: describe_method,
			count: count_method
		};
		return _readonly ? export_readonly : export_full;
	};

	if ((typeof module === 'undefined' ? 'undefined' : _typeof(module)) === 'object' && module && _typeof(module.exports) === 'object') {
		module.exports = _crudder;
	} else {
		window.crudder = _crudder;
	}

	//end of use strict 
})(this);
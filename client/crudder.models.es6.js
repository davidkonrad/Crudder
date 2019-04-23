/**
 * crudder client models 
 *
 * @version v0.0.1 - 17-03-2019
 * @author David Konrad (davidkonrad at gmail dot com)
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

(function () {
'use strict';

window.crudderModels = function(CRUD) {

	const Err = {
		MISSING_CRUD: 'crudder instance missing in arguments',
		MISSING_NAME: 'Model must have a name',
		MISSING_DEF: 'Model must have at least one field definition',
		INVALID_FIELD_DEF: 'Invalid field definition: ${s}. Fields must be either a DataTypes.* or object literal.',
		CIRCULAR_REF: 'Warning: Circular relationship detected <${s}>',
		//template literals did not work in my version of chrome?
		out: (e,s) => { return e.replace(/\$\{s\}/g, s) }
	}

	if (!CRUD || typeof CRUD !== 'object') {
		console.error(Err.MISSING_CRUD)
		return false
	}

	function _dc(src) {
		let target = Array.isArray(src) ? [] : {}
		for (let key in src) {
			let v = src[key];
			if (v) {
				if (typeof v === 'object') {
					target[key] = _dc(v)
				} else {
					target[key] = v
				}
			} else {
				target[key] = v
			}
		}
		return target
	}

	/**
		DataTypes
	 */ 
	function _dt(p) {
		this.defaultValue = p && p.defaultValue ? p.defaultValue : p
	}
	_dt.prototype.format = function(value) {
		return value ? value : this.defaultValue 
	}
	function _dt_bool(def) {
		_dt.call(this, { defaultValue: def } )
		var reg = RegExp(/(1|true)/)
		this.format = function(value) {
			if (!value) return _dt.prototype.format.call(this, value)
			return reg.test(value)
		}
	}
	function _dt_int(def) {
		_dt.call(this, { defaultValue: def } )
		this.format = function(value) {
			if (!value) return _dt.prototype.format.call(this, value)
			return parseInt(value, 10)
		}
	}
	function _dt_float(def) {
		_dt.call(this, { defaultValue: def } )
		this.format = function(value) {
			if (!value) return _dt.prototype.format.call(this, value)
			return parseFloat(value)
		}
	}
	function _dt_timestamp(def) {
		_dt.call(this, { defaultValue: def } )
		this.format = function(value) {
			if (!value) return _dt.prototype.format.call(this, value)
			return new Date(value)
		}
	}
	function _dt_json(def) {
		_dt.call(this, { defaultValue: def } )
		this.format = function(value) {
			if (!value) return _dt.prototype.format.call(this, value)
			return JSON.parse(value)
		}
	}

	function Cache() {
		let _cache = []
		const _key = (p) => escape(JSON.stringify(p)).replace(/\%/g,'')
		const _get = (p) => _cache[_key(p)]
		const _put = (p,v) => { if (!_has(p))	_cache[_key(p)] = _dc(v) }
		const _has = (p) => _cache[_key(p)] !== undefined ? true : false 
		return {
			has: (params) => _has(params),
			get: (params) => _get(params),
			put: (params, value) => _put(params, value)
		}
	}

	/**
		Model definition; for now 
			field defs
			{
				type: CRUD.DataTypes.type(default),
				primaryKey: true,
				fieldName: 'name'
			}
			model def 
			{
				tableName: 'name',
				cache: true
				relations: [ ... ]
			}	
	*/
	function Model(name, fields, def) {
		var err;
		if (!name) err = Err.MISSING_NAME
		if (!fields || fields.length<0) err = Err.MISSING_DEF
		if (err) {
			throw new Error(err)
			return false
		}

		for (var f in fields) {
			if (!fields[f].type) {
				if (typeof fields[f] !== 'object') {
					/**
					 * TODO: A big fat error and failed Model creation is deserved here
					 * for now we just forgive and keep the field as VARCHAR
 					 */
					console.warn(Err.out(Err.INVALID_FIELD_DEF, f))
					fields[f] = {	type: CRUD.DataTypes.VARCHAR() }
				} else {
					fields[f] = {	type: fields[f]	}
				}
			}
			if (!fields[f].fieldName) fields[f].fieldName = f 
		}

		const tableName = def && def.tableName || name
		const _tag = Symbol(name) 
		const _name = name
		const _cache = def && !!def.cache ? new Cache() : false
		let _data = null

		const getPrimaryKey = function() {
			for (var f in fields) {
				if (fields[f].primaryKey && fields[f].primaryKey === true) return f
			}
			return Object.keys(fields)[0]
		}

		const getFields = function() {
			let r = [];
			for (var f in fields) {
				r.push(fields[f].fieldName)
			}
			return r
		} 

		const processMapping = function(r) {
			r.forEach(function(row) {
				for (var f in fields) {
					if (f !== fields[f].fieldName) {
						row[f] = row[fields[f].fieldName]
						delete row[fields[f].fieldName]
					}
				}
			})
			return r
		}

		const processFormat = function(r) {
 			const format = function(fieldName, value) {
				for (var f in fields) {
					if (fieldName === fields[f].fieldName) return fields[f].type.format(value)		
				}
			} 
			r.forEach(function(row) {
				for (var field in row) {
					row[field] = format(field, row[field])
				}
			})
			return r
		}

		const circularRefWarning = function(name) {
			console.error(Err.out(Err.CIRCULAR_REF, name))
			return false
		}

		const processHasOne = function(rel, param, name, row) {
			if (rel.tag() == _tag) return circularRefWarning()
			rel.get(param, { limit: 1 } ).then(function(data) {
				row[name] = data && data.length ? data[0] : {}
			})
		}

		const processHasMany = function(rel, param, name, row) {
			if (rel.tag() == _tag) return circularRefWarning()
			rel.get(param).then(function(data) {
				row[name] = data
			})
		}

		const processRelations = function(r) {
			if (!def || !def.relations || !def.relations.length) return r
			const rel = def.relations
			const pk = getPrimaryKey()
			r.forEach(function(row) {
				for (var h in rel) {
					var p = { [rel[h].foreignKey]: rel[h].key ? row[rel[h].key] : row[pk] }
					if (rel[h].hasOne) {
						const hasone_name = rel[h].as || rel[h].hasOne.name()
						processHasOne(rel[h].hasOne, p, hasone_name, row)
					}
					if (rel[h].hasMany) {
						const hasmany_name = rel[h].as || rel[h].hasMany.name()
						processHasMany(rel[h].hasMany, p, hasmany_name, row)
					}
				}
			})
			return r
		}	
 
		return {
			get: function(params) {
				var _self = this;
				return new Promise(function(resolve, reject) {
					var orig_params = _dc(params)
					if (_cache && _cache.has(orig_params)) {
						console.log('CACHE')
						resolve(_cache.get(orig_params)) 
						return 
					} 
					var t = { [tableName]: getFields() }
					CRUD.get(t, params).then(function(r) {
						_self._data = r
						if (_cache) _cache.put(orig_params, r)
						resolve( processMapping( processFormat( processRelations( r ))))
					})
				})
			},
			insert: function(params) {
				var _self = this;
				return new Promise(function(resolve, reject) {
					CRUD.insert(tableName, params).then(function(r) {
						_self._data = r
						resolve( processFormat( r ))
					})
				})
			},
			delete: function(params) {
				var _self = this;
				return new Promise(function(resolve, reject) {
					CRUD.insert(tableName, params).then(function(r) {
						_self._data = r
						resolve( processFormat( r ))
					})
				})
			},
			update: function(params) {
				var _self = this;
				return new Promise(function(resolve, reject) {
					CRUD.update(tableName, params).then(function(r) {
						_self._data = r
						resolve( processFormat( r ))
					})
				})
			},
			data: () => _data,
			name: () => _name,
			tag: () => _tag
		}
	}

	CRUD.DataTypes = {
		BOOL: (def) => (def) => new _dt_bool(def),
		INT: (def) => new _dt_int(def),
		FLOAT: (def) => new _dt_float(def),
		TIMESTAMP: (def) => new _dt_timestamp(def),
		DATETIME: (def) => new _dt_timestamp(def),
		VARCHAR: (def) => new _dt(def),
		TEXT: (def) => new _dt(def),
		JSON: (def) => new _dt_json(def)
	}

	CRUD.Models = {
		define: function(name, fields, def) {
			CRUD.Models[name] = new Model(name, fields, def)
			return CRUD.Models[name]
		}	
	}

	return CRUD
}

//end of use strict 
}());


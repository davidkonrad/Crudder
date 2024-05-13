/**
 * crudder plugin
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

'use strict';

const schema = (function() {

	let schemas = undefined
	let table = undefined

	const init = function(params) {
		schemas = params && params.schema ? params.schema : {}
	}

	const beforeFetch = function(data) {
		table = data.__table
		return data
	}

	const processTable = function(data) {
		let ret = []
		data.forEach(function(rec) {
			for (let field in rec) {
				const schema = schemas[table]
				if (schema[field] !== undefined) {
					if (typeof schema[field] === 'object') {
						if (schema[field].type) {
							switch (schema[field].type) {
								case Number:
									rec[field] = new Intl.NumberFormat(schema[field].locale, schema[field].options).format(rec[field])
									break
								case Date:
									rec[field] = new Intl.DateTimeFormat(schema[field].locale, schema[field].options).format(new Date(rec[field]))
									break
								default:
									rec[field] = schema[field].type(rec[field]).valueOf()
									break
							}
						}
					} else {
						console.log(field, schema[field](rec[field]).valueOf())
						rec[field] = schema[field](rec[field]).valueOf()
					}
				}
			}
			ret.push(rec)
		})
		return ret
	}
	
	const afterFetch = function(data) {
		console.log('sch afterFecth', schemas, table, schemas[table])
		return schemas[table] ? processTable(data) : data
	}

	return {
		init,
		beforeFetch,
		afterFetch
	}

})();

export { schema } 



const schema = (function() {

	let schemas = undefined
	let table = undefined

	const init = function(params) {
		schemas = params && params.schema ? params.schema : {}
	}

	const beforeFetch = function(data) {
		console.log('xxx', data.__table)
		table = data.__table
		return data
	}

	const processTable = function(data) {
		console.log('afterFetch, processTable', data)
		let ret = []
		data.forEach(function(rec) {
			console.log(rec)
			//let r =
			for (let field in rec) {
				console.log(table, field, schemas[table][field])
				if (schemas[table][field] !== undefined) {
					console.log('ok')
					rec[field] = schemas[table][field](rec[field]).valueOf()
				}
			}
			ret.push(rec)
		})
		return ret
	}
	
	const afterFetch = function(data) {
		console.log('schemas', schemas)
		console.log('afterFetch', table)
		console.log('afterFetch', data)
		return schemas[table] ? processTable(data) : data
//		return data
	}

	return {
		init,
		beforeFetch,
		afterFetch
	}

})();

export { schema } 


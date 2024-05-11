
const types = (function() {

/*
	const native = {
		Boolean(),
		String(),
		Date(),
		Number(),
		Array(),
	}
*/

/*

beforeParse
beforeFetch
afterFetch


*/
	const register = function(name, def) {

		schemas[name] = def
	}

	const process = function() {
		console.log('hello')
	}

	return {
		register,
	}

})();

export { types } 


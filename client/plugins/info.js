
const info = (function() {

	const init = function() {
		console.log(this)
		console.log('hello')
	}

	return {
		init
	}

})();

export { info } 


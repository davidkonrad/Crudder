/**
 * Crudder test
 *
 * (c) 2024-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud, process) {

	describe( f.sectionOther('field definitions (selectParams)'), function() {

		// really odd alias name, treated different in different databases
		describe( f.header('really odd alias name, treated different in different databases'), function() {
			it( f.text('Should return { error: message } or valid dataset'), function(){
				const param = { fields: [
					'first_name', 
					{ '%¤! _ ': { sqrt: 4 }}
				]} 
				return crud.readOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					switch (process.db_provider) {
						case 'sqlite':
						case 'mysql':
							expect( res['%¤! _ '] ).to.be.exist
							break
						default :
							expect( res.error ).to.be.exist
							break
					}
				})
			})
		})

		// number as field alias name
		describe( f.header('legal field definition with number as alias name'), function() {
			it( f.text('Should return { error: message } or valid dataset '), function(){
				const param = { fields: [
					'first_name', 
					{ 42: { sqrt: 4 }}
				]} 
				return crud.readOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					switch (process.db_provider) {
						case 'mysql':
						case 'sqlite':
							expect( res['42'] ).to.be.exist
							break
						default :
							expect( res.error ).to.be.exist
							break
					}
				})
			})
		})

		describe( f.header('legal field definition with typical reserved words as alias name'), function() {
			it( f.text('Should return { error: message } or valid dataset'), function(){
				const param = { fields: [
					'first_name', 
					{ SELECT: { sqrt: 4 }}
				]} 
				return crud.readOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					switch (process.db_provider) {
						case 'mysql':
						case 'sqlite':
							expect( res.SELECT ).to.be.exist
							break
						case 'postgresql':
							expect( res.select ).to.be.exist
							break
						default :
							expect( res.error ).to.be.exist
							break
					}
				})
			})
		})
	})
}






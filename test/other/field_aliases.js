/**
 * Crudder test
 *
 * 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionOther('good, bad and ugly field definitions (selectparams)'), function() {

		describe( f.header('basic field alias, a as b'), function() {
			it( f.text('Should return object with test == Arthur'), function(){
				const params = { fields: [ { test: ':first_name' }, 'last_name' ]} 
				return crud.readOne('test_table',  { id: 1 }, params).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Arthur')
				})
			})
		})

		describe( f.header('field aliases'), function() {
			it( f.text('Should return one object with firstName = Arthur, fullName = Arthur Dent ..'), function(){
				const selectParams =  { fields: [ 
					{ firstName: ':first_name' }, 
					{ lastName: ':last_name' }, 
					{ fullName: { concat: [':first_name', ' ', ':last_name'] }}
				]}
				return crud.readOne('test_table',  { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect(res).to.satisfy(function(res) { 
						//postgresql always lowercase field names (unless quoted)
						if (res.fullName && res.fullName === 'Arthur Dent') return true 
						if (res.fullname && res.fullname === 'Arthur Dent') return true 
						return false
					})
				})
			})
		})

//unicode test
//アーサー, 字段名称
		describe( f.header('field alias in unicode, i.e table.アーサー'), function() {
			it( f.text('Should return object { error: message } '), function(){
				const param = { fields: [
					'first_name', 
					{ 'アーサー': { sqrt: 4 }}
				]} 
				return crud.readOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.アーサー ).to.be.exist
				})
			})
		})
	})
}



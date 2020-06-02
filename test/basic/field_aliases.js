/**
 * Crudder test
 *
 * @copyright Copyright (c) 2019-  D.Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')
const p = require('../lib/prep')

//basic field alias
let tests = [{
	type: 'getone',
	header: 'field aliases',
	code: `crud.get('test_table', { }, 
     { fields: [
       { firstName: ':first_name' },
       { lastName: ':last_name' }, 
       { fullName: concat[':first_name', ' ', ':last_name'] }
    ]})`,
	sql: "select first_name as firstName, last_name as lastName, concat(first_name, ' ', last_name) as fullName from test_table",
	text: 'Should return 3 rows ',
	table: 'test_table',
	params: {},
	selectParams:  { fields: [ 
		{ firstName: ':first_name' }, 
		{ lastName: ':last_name' }, 
		{ fullName: { concat: [':first_name', ' ', ':last_name'] }}
	]},
	prop: 'firstName',
	equal: 'Arthur'
}]

/*
	  describe( f.header('basic field alias, a as b'), function() {
			const code = "crud.readOne('test_table', {}, { fields: [ { test: ':first_name' }, last_name ]} )"
			const sql = 'select first_name as test, last_name from test_table limit 1'
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql( sql ))
	    })
	    it( f.text('Should return object with property test'), function(){
				const selectParams = { fields: [ 
					'last_name', { test: ':first_name' } ] 
				}
				return crud.readOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.be.exist
				})
			})
	  })

	})
*/
tests.push({	
  type: 'getOne',
	header: 'basic field alias, a as b',
	code: `crud.readOne('test_table', {}, { fields: [ { test: ':first_name' }, last_name ]} )`,
	sql: 'select first_name as test, last_name from test_table limit 1',
	text: 'Should return object with property firstName == Arthur',
	table: 'test_table',
	params: { first_name: { like: 'A%' }},
	selectParams:  { fields: [ 
		{ firstName: { trim: ':first_name' }}, 
		{ lastName: ':last_name' }, 
		{ fullName: { concat: [':first_name', ' ', ':last_name'] }},
	]},
	prop: 'firstName',
	equal: 'Arthur'
})

module.exports = function(crud, process) {

	describe( f.sectionBasic('good, bad and ugly field definitions'), function() {

		tests.forEach( test => {
			p(test, crud, process)
		})

//unicode test
//アーサー
//字段名称
	  describe( f.header('field alias in unicode, i.e table.アーサー'), function() {
			const code = "crud.readOne('test_table', {}, { fields: [ first_name, { 'アーサー': { sqrt: 4 }} ]} })"
			const sql = 'select first_name, sqrt(4) as "アーサー" from test_table limit 1'
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql( sql ))
	    })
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



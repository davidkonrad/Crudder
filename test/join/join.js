/**
 * crudder test
 *
 * @copyright Copyright (c) 2020-  D.Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionJoin('join'), function() {

// basic 
	  describe( f.header('basic join '), function() {
			const sql = 'select main.*, lj1.* from test_table main left join rel_table lj1 on lj1.table_id = main.id '
			const code =  "crud.get('test_table', {}, { join: { table: 'rel_table', on: ['table_id', 'id' ] }})"
			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
	    })
	    it( f.text('Should return 3 rows'), function(){
				const selectParams = {
					join: { table: 'rel_table', on: ['table_id', 'id' ] }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(3)
				})
			})
	  })


// bad join definition, missing on
	  describe( f.header('bad join declaration, missing on definition'), function() {
			const sql = 'select main.*, lj1.* from test_table main left join rel_table lj1'
			const code =  "crud.get('test_table', {}, { join: { table: 'rel_table' }})"
			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
	    })
	    it( f.text('Should return 3 rows'), function(){
				const selectParams = {
					join: { table: 'rel_table' }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(3)
				})
			})
	  })


// bad join definition, on is a string
	  describe( f.header('bad join definition, on is a string'), function() {
			const sql = 'select main.*, lj1.* from test_table main left join rel_table lj1'
			const code =  "crud.get('test_table', {}, { join: { table: 'rel_table' }})"
			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
	    })
	    it( f.text('Should return 3 rows'), function(){
				const selectParams = {
					join: { table: 'rel_table', on: 'foo,bar' }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(3)
				})
			})
	  })

// join definition with field alias
	  describe( f.header('join with field alias'), function() {
			const sql = 'select main.*, lj1.text_value as test from test_table main left join rel_table lj1 on lj1.table_id = main.id'
			const code =  "crud.get('test_table', {}, { join: { table: 'rel_table' }})"
			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
	    })
	    it( f.text('Should return 3 rows'), function(){
				const selectParams = {
					fields: [ { test: { substr: [':first_name', 1, 3] }}, 'last_name' ],
					join: { table: 'rel_table', on: ['table_id', 'id'] }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(3)
				})
			})
	  })

	})

}

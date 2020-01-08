/**
 * crudder test
 *
 * @copyright Copyright (c) 2020 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionExpr('NULL update'), function() {

		// 'null'
	  describe( f.header("update field to 'null'"), function() {
			before(function() {
				console.log( f.code("crud.update('test_table', { id: 3, int_value: 'null' })") )
				console.log( f.sql('update test_table set int_value = null where id = 3' ) )
	    })
	    it( f.text('Should return { recordsUpdated: 1 }'), function() {
				const param = { 
					id: 3, 
					int_value: 'null'
				}
				return crud.update('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.recordsUpdated ).to.equal(1)
				})
			})
	  })

		// test 'null' value
	  describe( f.header("test field is set to null"), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { id: 3 })") )
				console.log( f.sql('select * from test_table where id = 3' ) )
	    })
	    it( f.text('Should return one record with int_value === NULL'), function() {
				const param = { 
					id: 3
				}
				return crud.getOne('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.int_value ).to.equal(null)
				})
			})
	  })

		// null
	  describe( f.header("update field to null (using javascript type null)"), function() {
			before(function() {
				console.log( f.code("crud.update('test_table', { id: 2, int_value: null })") )
				console.log( f.sql('update test_table set int_value = null where id = 2' ) )
	    })
	    it( f.text('Should return { recordsUpdated: 1 }'), function() {
				const param = { 
					id: 2, 
					int_value: 'null'
				}
				return crud.update('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.recordsUpdated ).to.equal(1)
				})
			})
	  })

		// test null value
	  describe( f.header("test field is set to null (after using javascript type null)"), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { id: 2 })") )
				console.log( f.sql('select * from test_table where id = 2' ) )
	    })
	    it( f.text('Should return one record with int_value === NULL'), function() {
				const param = { 
					id: 2
				}
				return crud.getOne('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.int_value ).to.equal(null)
				})
			})
	  })

	})

}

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

	describe( f.sectionExpr('Various NULL updates'), function() {

		//update field using 'null'
	  describe( f.header("update field to null (using 'null' string)"), function() {
			before(function() {
				console.log( f.code("crud.update('test_table', { id: 3, int_value: 'null' })") )
				console.log( f.sql('update test_table set int_value = "null" where id = 3' ) )
	    })
	    it( f.text("Should update the field to NULL"), async() => {
				await crud.update('test_table', { id: 3, int_value: 'null' })
				return crud.getOne('test_table', { id: 3 }).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.int_value ).to.equal( null )
				})
			})
	  })

		// update field using null
	  describe( f.header("update field to null (using javascript type null)"), function() {
			before(function() {
				console.log( f.code("crud.update('test_table', { id: 2, int_value: null })") )
				console.log( f.sql('update test_table set int_value = null where id = 2' ) )
	    })
	    it( f.text("Should update the field to NULL"), async() => {
				await crud.update('test_table', { id: 2, int_value: null })
				return crud.getOne('test_table', { id: 2 }).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.int_value ).to.equal( null )
				})
			})
	  })

	})

}

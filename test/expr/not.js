/**
 * crudder test
 *
 * @copyright Copyright (c) 2019 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionExpr('not'), function() {

		// not <> value
	  describe( f.header('not <> value'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { first_name: { not: 'John' } })") )
				console.log( f.sql('select * from test_table where first_name <> "John"' ) )
	    })
	    it( f.text('Should return 1 row'), function() {
				const param = { 
					first_name: { not: 'John' }
				}
				return crud.get('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
	  })

		// not <> null
	  describe( f.header('not <> null'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { float_value: { not: null } })") )
				console.log( f.sql('select * from test_table where float_value <> null' ) )
	    })
	    it( f.text('Should return 2 rows'), function() {
				const param = { 
					float_value: { not: null }
				}
				return crud.get('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
	  })


	})

}

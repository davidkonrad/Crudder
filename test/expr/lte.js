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

	describe( f.sectionExpr('lte'), function() {

		// lte <=
	  describe( f.header('lte <='), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { float_value: { lte: -1 } } )") )
				console.log( f.sql('select * from test_table where float_value <= -1' ) )
	    })
	    it( f.text('Should return 1 row'), function() {
				const param = { 
					float_value: { lte: -1 }
				}
				return crud.get('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
				})
			})
	  })


	})

}

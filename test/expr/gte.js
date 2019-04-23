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

	describe( f.sectionExpr('gte'), function() {

		// gte >=
	  describe( f.header('gte >='), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { float_value: { gte: -42.42 } })") )
				console.log( f.sql('select * from test_table where float_value >= -42.42' ) )
	    })
	    it( f.text('Should return 2 rows'), function() {
				const param = { 
					float_value: { gte: -42.42 }
				}
				return crud.get('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
	  })


	})

}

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

	describe( f.sectionExpr('not like'), function() {

		// not like
	  describe( f.header('not like'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { float_value: { notLike: 'j%' } })") )
				console.log( f.sql('select * from test_table where first_name not like "j%"' ) )
	    })
	    it( f.text('Should return 2 rows'), function() {
				const param = { 
					float_value: { notLike: 'j%' }
				}
				return crud.get('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
	  })


	})

}

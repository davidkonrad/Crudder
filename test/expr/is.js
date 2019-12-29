/**
 * crudder test
 *
 * @copyright Copyright (c) 2019-20 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionExpr('is'), function() {

		// is
	  describe( f.header('is'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { date_value: { is: 'null' } })") )
				console.log( f.sql('select * from test_table where date_value is null' ) )
	    })
	    it( f.text('Should return 2 rows'), function() {
				const param = { 
					date_value: { is: 'null' }
				}
				return crud.get('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
	  })

	})

}

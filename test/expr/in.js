/**
 * crudder test
 *
 * @copyright Copyright (c) 2019-21 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionExpr('in'), function() {

		// in
	  describe( f.header('in'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { last_name: { in: ['Dent', 'Doe'] } })") )
				console.log( f.sql('select * from test_table where last_name in ("Dent", "Doe")' ) )
	    })
	    it( f.text('Should return 2 rows'), function() {
				const param = { 
					last_name: { in: ['Dent', 'Doe'] }
				}
				return crud.get('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
	  })

	})

}

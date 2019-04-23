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

	describe( f.sectionExpr('multiple exprs'), function() {

		// like, gt
	  describe( f.header('like, gt'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { first_name: { like: '%Arthur%' }, int_value: { gt: 50 } })") )
				console.log( f.sql('select * from test_table where first_name like "j%"' ) )
	    })
	    it( f.text('Should return 1 row'), function() {
				const param = { 
					first_name: { like: '%Arthur%' },
					int_value: { gt: 50 },
				}
				return crud.get('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
				})
			})
	  })


	})

}

/**
 * crudder test
 *
 * @copyright Copyright (c) 2019-  D.Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionBasic('count() tests'), function() {

// count()
	  describe( f.header('count()'), function() {
			before(function() {
				console.log( f.code("crud.count('test_table')" ) )
				console.log( f.sql('select count(*) from test_table' ) )
	    })
	    it( f.text('Should return 1 object with count == 3'), function(){
				return crud.count('test_table').then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.count) ).to.equal(3)
				})
			})
	  })

	})

}

/**
 * crudder test
 *
 * @copyright Copyright (c) 2022- David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionBasic('tables'), function() {

		// describe() table exists 
	  describe( f.header('get tables info from database '), function() {
			before(function() {
				console.log( f.code("crud.tables()" ) )
				console.log( f.sql('[desc] test_table' ) )
	    })
	    it( f.text('Should return 2 rows'), function(){
				return crud.tables().then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
	  })

	})

}

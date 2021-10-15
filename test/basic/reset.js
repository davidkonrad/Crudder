/**
 * crudder test
 *
 * @copyright Copyright (c) 2020-21  D.Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud /*, process*/) {

	describe( f.sectionBasic('reset test tables'), function() {

		// reset test_table
	  describe( f.header('Truncate tables and restart autoincrement'), function() {
			before(function() {
				console.log( f.code("crud.prepared('ResetTestTables', {} )") )
				console.log( f.sql("Various, see server/Test.php for details") )
	    })
 	    it( f.text('Should return { success: true, ... }'), function(){
				return crud.prepared('ResetTestTables', {} ).then(function(res) {
					process.db_provider = res.db_provider || process.db_provider
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.success ).to.equal(true)
				})
		  })
		})
	})

}

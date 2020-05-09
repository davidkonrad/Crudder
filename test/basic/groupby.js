/**
 * crudder test
 *
 * @copyright Copyright (c) 2020-  D.Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionBasic('group by tests'), function() {

// group by on { field: }
	  describe( f.header('group by on { field: }'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', {}, { groupBy: { field: 'first_name' }} )" ) )
				console.log( f.sql('select * from test_table group by first_name' ) )
	    })
	    it( f.text('Should return 2 rows'), function(){
				return crud.get('test_table', {}, { groupBy: { field: 'first_name' }}).then(function(res) {
					console.log(res)
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
	  })

	})

}


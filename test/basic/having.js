/**
 * crudder test
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionBasic('having tests'), function() {

// having on field equal string
		describe( f.header('having on field equal string'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', {}, { having: { ':first_name': 'Arthur' }} )" ) )
				console.log( f.sql('select * from test_table order by int_value' ) )
			})
			it( f.text('Should return 3 rows with first row having int_value == 13'), function(){
				return crud.get('test_table', {}, { having: { ':first_name': 'Arthur' }}).then(function(res) {
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res[0].int_value) ).to.equal(13)
				})
			})
		})

	})

}


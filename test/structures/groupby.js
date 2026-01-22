/**
 * Crudder test
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {
	
	describe( f.sectionStructures('groupBy tests'), function() {

		describe( f.header('group by on field'), function() {
			it( f.text('Should return 2 rows'), function() {
				const selectParams = { 
					groupBy: { field: 'date_value' }, 
					fields: ['date_value', { sum_int_value: { sum: ':int_value' }} ] 
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
		})

	})
}


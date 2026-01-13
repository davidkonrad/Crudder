/**
 * crudder test
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionMath('sum'), function() {

		// sum() field
		describe( f.header('sum() field'), function() {
			it( f.text('Should return 1 object with test == 42'), function() {
				const selectParams = { 
					fields: [
						{ test: { sum: ':int_value' } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(160)
				})
			})
		})

	})

}

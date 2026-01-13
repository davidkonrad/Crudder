/**
 * crudder test
 *
 * (c) 2019- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionMath('sqrt'), function() {

		// sqrt() string
		describe( f.header('sqrt() value'), function() {
			it( f.text('Should return 1 object with test == 4'), function() {
				const selectParams = { 
					fields: [
						'last_name', 
						{ test: { sqrt: 16 } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseFloat(res.test) ).to.equal(4)
				})
			})
		})

		// sqrt() field
		describe( f.header('sqrt() field'), function() {
			it( f.text('Should return 1 object with test ~6'), function() {
				const selectParams = { 
					fields: [
						{ test: { sqrt: ':int_value' } }
					]
				}
				return crud.readOne('test_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( Math.round(res.test) ).to.equal(6)
				})
			})
		})

	})

}

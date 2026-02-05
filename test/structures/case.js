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

	describe( f.sectionStructures('case tests'), function() {

		// case when
		describe( f.header('case when'), function() {
			it( f.text('Should return 3 rows'), function(){
				const selectParams = { fields: [
					'int_value',
					{ test: { case: [
							{ float_value: { gt: 0 }, return: 'Positive' },
							{ float_value: { lt: 0 }, return: 'Negative' },
						]}
					}
				]}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(3)
				})
			})
		})

	})

}

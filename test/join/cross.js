/**
 * crudder test
 *
 * (c) 2020-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionJoin('cross join'), function() {

		// basic cross join
		describe( f.header('Basic cross join '), function() {
			it( f.text('Should return 12 rows'), function(){
				const selectParams = {
					crossJoin: { table: 'rel_table' }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(12)
				})
			})
		})

	})

}

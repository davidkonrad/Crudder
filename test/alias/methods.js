/**
 * Crudder test
 *
 * (c) 2026 - David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionAlias('method aliases'), function() {

		// select
		describe( f.header('select (for get)'), function() {
			it( f.text('Should return array with length == 2'), function() {
				const whereParams = { 
					first_name: { like: '%A%' },
					last_name: { like: '%D%' }
				}
				return crud.select('test_table', whereParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
		})


	})

}

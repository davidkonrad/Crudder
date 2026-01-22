/**
 * Crudder test
 *
 * (c) 2026 - David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const dt = require('../lib/dateTime')
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionDateTime('curdate'), function() {

		// curdate()
		describe( f.header('curdate()'), function() {
			const today = dt.today_YYYY_MM_DD() 
			it( f.text('Should return 1 object with test == '+today), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { curdate: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal( today )
				})
			})
		})

	})

}

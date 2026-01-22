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

	describe( f.sectionDateTime('unix_timestamp'), function() {

		// unix_timestamp()
		describe( f.header('unix_timestamp()'), function() {
			const today = dt.today_YYYY_MM_DD() 
			it( f.text('Should return 1 object with test ~~ ' + today), function() {
				const param = { 
					fields: [
						{ test: { unix_timestamp: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					const ut = new Date(res.test * 1000)
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( dt.today_YYYY_MM_DD(ut) ).to.equal(today)
				})
			})
		})

	})

}

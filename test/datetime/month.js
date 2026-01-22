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

	describe( f.sectionDateTime('month'), function() {

		// month()
		describe( f.header('month()'), function() {
			const month = dt.month() 
			it( f.text('Should return 1 object with test == ' + month), function() {
				const param = { 
					fields: [
						{ test: { month: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(month)
				})
			})
		})

		// month() value
		describe( f.header('month() value'), function() {
			const month = dt.month('2019-10-04 22:23:00') 
			it( f.text('Should return 1 object with test == ' + month), function() {
				const param = { 
					fields: [
						{ test: { month: '2019-10-04 22:23:00' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(month)
				})
			})
		})

	})

}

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

	describe( f.sectionDateTime('hour'), function() {

		// hour()
		describe( f.header('hour()'), function() {
			const hour = dt.hour()
			it( f.text('Should return 1 object with test == '+hour), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { hour: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal( hour )
				})
			})
		})

		// hour() value
		describe( f.header('hour() value'), function() {
			const hour = dt.hour('2019-10-04 22:23:00')
			it( f.text('Should return 1 object with test == ' + hour), function() {
				const param = { 
					fields: [
						{ test: { hour: '2019-10-04 22:23:00' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(hour)
				})
			})
		})

	})

}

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

	describe( f.sectionDateTime('week'), function() {

		// week()
		describe( f.header('week()'), function() {
			const week = dt.week() 
			it( f.text('Should return 1 object with test == ' + week), function() {
				const param = { 
					fields: [
						{ test: { week: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal( week )
				})
			})
		})

		// week() value
		describe( f.header('week() value'), function() {
			const week = dt.week('2019-10-04 22:23:00') 
			it( f.text('Should return 1 object with test == ' + week ), function() {
				const param = { 
					fields: [
						{ test: { week: '2019-10-04 22:23:00' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(week)
				})
			})
		})

		// week() on field 
		describe( f.header('week() value'), function() {
			const week = dt.week('1942-12-12') 
			it( f.text('Should return 1 object with test == ' + week ), function() {
				const param = { 
					fields: [
						{ test: { week: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(week)
				})
			})
		})

	})

}

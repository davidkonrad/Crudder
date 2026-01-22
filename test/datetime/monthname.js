/**
 * Crudder test
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const dt = require('../lib/dateTime')
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionDateTime('monthname'), function() {

		// monthname()
		describe( f.header('monthname()'), function() {
			const monthname = dt.monthName() 
			it( f.text('Should return 1 object with test == '+monthname), function() {
				const param = { 
					fields: [
						{ test: { monthname: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal(monthname)
				})
			})
		})

		// monthname() value
		describe( f.header('monthname() value'), function() {
			const monthname = dt.monthName('2019-10-04 22:23:00') 
			it( f.text('Should return 1 object with test == ' + monthname), function() {
				const param = { 
					fields: [
						{ test: { monthname: '2019-10-04 22:23:00' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal(monthname)
				})
			})
		})

		// monthname() illegal value
		describe( f.header('monthname() illegal value'), function() {
			it( f.text('Should return 1 object with { error: msg }'), function() {
				const param = { 
					fields: [
						{ test: { monthname: 'abc' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					//all providers return null / 'null'
					if (res.test === null) res.test = res.test = 'null'
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('null')
				})
			})
		})

		// monthname() field
		describe( f.header('monthname() field'), function() {
			const monthname = dt.monthName('1942-12-12') 
			it( f.text('Should return 1 object test == ' + monthname), function() {
				const param = { 
					fields: [
						{ test: { monthname: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal(monthname)
				})
			})
		})

	})

}

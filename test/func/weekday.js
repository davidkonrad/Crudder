/**
 * crudder test
 *
 * @copyright Copyright (c) 2019 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const moment = require('moment')
const f = require('../lib/formatter')

module.exports = function(crud, process) {

	describe( f.section('weekday'), function() {

		// weekday
	  describe( f.header('weekday()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { weekday: null } }] )") )
				console.log( f.sql('select weekday() as test from test_table limit 1' ) )
	    })
			const weekday = new Date().getDay() //moment().isoWeekday() 
	    it( f.text('Should return 1 object with test == ' + weekday), function() {
				const param = { 
					fields: [
						{ test: { weekday: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(weekday)
				})
			})
	  })

		// weekday with value
	  describe( f.header('weekday() value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { weekday: '2019-10-04 22:23:00' } }] )") )
				console.log( f.sql('select weekday() as test from test_table limit 1' ) )
	    })
			const weekday = new Date('2019-10-04 22:23:00').getDay() // moment('2019-10-04 22:23:00').isoWeekday()
	    it( f.text('Should return 1 object with test == ' + weekday), function() {
				const param = { 
					fields: [
						{ test: { weekday: '2019-10-04 22:23:00' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(weekday)
				})
			})
	  })

		// weekday on field
	  describe( f.header('weekday() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { weekday: ':date_value' } }] )") )
				console.log( f.sql('select weekday(date_value) as test from test_table where id = 1' ) )
	    })
			const weekday = new Date('1942-12-12').getDay() // moment('1942-12-12').isoWeekday()
	    it( f.text('Should return 1 object with test == ' + weekday), function() {
				const param = { 
					fields: [
						{ test: { weekday: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(weekday)
				})
			})
	  })

		// weekday illegal value
	  describe( f.header('weekday() illegal value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { weekday: 'abc' } }] )") )
				console.log( f.sql('select weekday("abc") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return object with { error: msg }'), function() {
				const param = { 
					fields: [
						{ test: { weekday: 'abc' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					switch (process.db_provider) {
						case 'mysql':
						case 'sqlite':
							if (res && res.test === null && !res.error) res.error = 'something'
							break
						default: 
							break
					}
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
	  })

	})

}

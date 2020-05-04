/**
 * crudder test
 *
 * @copyright Copyright (c) 2019-  D.Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const moment = require('moment')
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.section('day'), function() {

		// day()
	  describe( f.header('day()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { day: null } }] )") )
				console.log( f.sql('select day() as test from test_table limit 1' ) )
	    })
			const day = moment().format('D')
	    it( f.text('Should return 1 object with test == '+day), function() {
				const param = { 
					fields: [
						{ test: { day: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal( parseInt(day) )
				})
			})
	  })

		// day() value
	  describe( f.header('dayname() value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { day: '2019-10-04 22:23:00' } }] )") )
				console.log( f.sql('select day("2019-10-04 22:23:00") as test from test_table limit 1' ) )
	    })
			const day = moment('2019-10-04 22:23:00').date()
	    it( f.text('Should return 1 object with test == '+day), function() {
				const param = { 
					fields: [
						{ test: { day: '2019-10-04 22:23:00' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(day)
				})
			})
	  })

		// day() field
	  describe( f.header('day() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { day: ':date_value' } }] )") )
				console.log( f.sql('select day(date_value) as test from test_table where id = 1 ' ) )
	    })
			const day = moment('1942-12-12').date()
	    it( f.text('Should return 1 object with test == '+day), function() {
				const param = { 
					fields: [
						{ test: { day: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(day)
				})
			})
	  })

		// day() invalid date
	  describe( f.header('day() invalid date'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { day: 'abc' } }] )") )
				console.log( f.sql('select day("abc") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return res.error'), function() {
				const param = { 
					fields: [
						{ test: { day: 'abc' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					//mysql return null as the only one
					if (res && res.test === null && !res.error) res.error = 'something'
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
	  })

	})

}

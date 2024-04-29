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

module.exports = function(crud) {

	describe( f.section('monthname'), function() {

		// monthname()
	  describe( f.header('monthname()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { monthname: null } }] )") )
				console.log( f.sql('select monthname() as test from test_table limit 1' ) )
	    })
			const monthname = moment().format('MMMM')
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
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { monthname: '2019-10-04 22:23:00' } }] )") )
				console.log( f.sql('select monthname("2019-10-04 22:23:00") as test from test_table limit 1' ) )
	    })
			const monthname = moment('2019-10-04 22:23:00').format('MMMM')
	    it( f.text('Should return 1 object with test == '+monthname), function() {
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
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { monthname: 'abc' } }] )") )
				console.log( f.sql('select monthname("abc") as test from test_table limit 1' ) )
	    })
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
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id:1 }, { fields: [{ test: { monthname: ':date_value' } }] )") )
				console.log( f.sql('select monthname(date_value) as test from test_table limit 1' ) )
	    })
			const monthname = moment('1942-12-12').format('MMMM')
 	    it( f.text('Should return 1 object test == '+monthname), function() {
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

		// month_name() alias
	  describe( f.header('monthname() alias month_name() on field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id:1 }, { fields: [{ test: { month_name: ':date_value' } }] )") )
				console.log( f.sql('select month_name(date_value) as test from test_table limit 1' ) )
	    })
			const month_name = moment('1942-12-12').format('MMMM')
 	    it( f.text('Should return 1 object test == '+month_name), function() {
				const param = { 
					fields: [
						{ test: { month_name: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal(month_name)
				})
			})
	  })

	})

}

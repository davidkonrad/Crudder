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

	describe( f.section('date'), function() {

		// date() value
	  describe( f.header('date() value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['first_name', { test: { date: '1913-03-13 03:03:03' } }] )") )
				console.log( f.sql('select first_name, date("1913-03-13 03:03:03") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 1913-03-13'), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { date: '1913-03-13 03:03:03' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('1913-03-13')
				})
			})
	  })

		// date('now') now
	  describe( f.header('date("now")'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['first_name', { test: { date: 'now' } }] )") )
				console.log( f.sql('select first_name, date("now") as test from test_table limit 1' ) )
	    })
			const today = moment().format('YYYY-MM-DD')
	    it( f.text('Should return 1 object with test == '+today), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { date: 'now' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal(today)
				})
			})
	  })

		// date() field
	  describe( f.header('date() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: ['first_name', { test: { date: ':date_value' } }] })") )
				console.log( f.sql('select first_name, date(date_value) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 1942-12-12'), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { date: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('1942-12-12')
				})
			})
	  })

	})

}

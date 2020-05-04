/**
 * crudder test
 *
 * @copyright Copyright(c) 2019- D.Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const moment = require('moment')
const f = require('../lib/formatter')

module.exports = function(crud, process) {

	describe( f.section('week'), function() {

		// week()
	  describe( f.header('week()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { week: null } }] )") )
				console.log( f.sql('select week() as test from test_table limit 1' ) )
	    })
			const week = moment().week()
	    it( f.text('Should return 1 object with test == '+week), function() {
				const param = { 
					fields: [
						{ test: { week: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					//take care of sqlite return 1 based weeks, week+1
					expect( parseInt(res.test) ).to.equal( process.db_provider == 'sqlite' ? week+1 : week )
				})
			})
	  })

		// week() value
	  describe( f.header('week() value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { week: '2019-10-04 22:23:00' } }] )") )
				console.log( f.sql('select week() as test from test_table limit 1' ) )
	    })
			const week = moment('2019-10-04 22:23:00').week()
	    it( f.text('Should return 1 object with test == '+week), function() {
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

	})

}

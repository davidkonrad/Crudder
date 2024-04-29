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

	describe( f.section('curtime'), function() {

		// curtime() 
	  describe( f.header('curtime()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['first_name', { test: { curtime: null } }] )") )
				console.log( f.sql('select first_name, curtime() as test from test_table limit 1' ) )
	    })
			const curTime = moment()
	    it( f.text('Should return 1 object with test == '+curTime.format('HH:mm:ss') ), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { curtime: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					//should sanity check
					const t = res.test.split(':')
					const ct = moment()
					ct.set({ hour:t[0], minute:t[1], second:t[2] })
					expect( ct.valueOf() ).to.be.at.least( curTime.valueOf() )
				})
			})
	  })

		// curtime() alias current_time()
	  describe( f.header('curtime() alias current_time()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { current_time: null } }] )") )
				console.log( f.sql('select current_time() as test from test_table limit 1' ) )
	    })
			const curTime = moment()
	    it( f.text('Should return 1 object with test == ' + curTime.format('HH:mm:ss') ), function() {
				const param = { 
					fields: [
						{ test: { current_time: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					//should sanity check
					const t = res.test.split(':')
					const ct = moment()
					ct.set({ hour:t[0], minute:t[1], second:t[2] })
					expect( ct.valueOf() ).to.be.at.least( curTime.valueOf() )
				})
			})
	  })

	})

}

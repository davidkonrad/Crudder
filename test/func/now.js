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

	describe( f.section('now'), function() {

		// now()
	  describe( f.header('now()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['first_name', { test: { now: null } }] )") )
				console.log( f.sql('select first_name, now() as test from test_table limit 1' ) )
	    })
			const today = moment().format('YYYY-MM-DD')
	    it( f.text('Should return 1 object with test == a timestamp'), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { now: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( Date.parse(res.test) ).to.be.above(0)
				})
			})
	  })

		// now() alias current_timestamp()
	  describe( f.header('now() alias current_timestamp()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { current_timestamp: null } }] )") )
				console.log( f.sql('select currrent_timestamp() as test from test_table limit 1' ) )
	    })
			const today = moment().format('YYYY-MM-DD')
	    it( f.text('Should return 1 object with test == a timestamp'), function() {
				const param = { 
					fields: [
						{ test: { current_timestamp: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( Date.parse(res.test) ).to.be.above(0)
				})
			})
	  })

	})

}

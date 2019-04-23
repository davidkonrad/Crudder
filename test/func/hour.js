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

	describe( f.section('hour'), function() {

		// hour()
	  describe( f.header('hour()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { hour: null } }] )") )
				console.log( f.sql('select hour() as test from test_table limit 1' ) )
	    })
			const hour = moment().hour()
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
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { hour: '2019-10-04 22:23:00' } }] )") )
				console.log( f.sql('select hour() as test from test_table limit 1' ) )
	    })
			const hour = moment('2019-10-04 22:23:00').format('HH')
	    it( f.text('Should return 1 object with test == '+hour), function() {
				const param = { 
					fields: [
						{ test: { hour: '2019-10-04 22:23:00' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal(hour)
				})
			})
	  })

	})

}

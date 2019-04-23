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

	describe( f.section('minute'), function() {

		// minute()
	  describe( f.header('minute()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { minute: null } }] )") )
				console.log( f.sql('select minute() as test from test_table limit 1' ) )
	    })
			const minute = moment().minute()
	    it( f.text('Should return 1 object with test == '+minute), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { minute: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal( minute )
				})
			})
	  })

		// minute() value
	  describe( f.header('minute() value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { minute: '2019-10-04 22:23:00' } }] )") )
				console.log( f.sql('select minute() as test from test_table limit 1' ) )
	    })
			const minute = moment('2019-10-04 22:23:00').minute()
	    it( f.text('Should return 1 object with test == '+minute), function() {
				const param = { 
					fields: [
						{ test: { minute: '2019-10-04 22:23:00' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(minute)
				})
			})
	  })

	})

}

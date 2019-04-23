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

	describe( f.section('month'), function() {

		// month()
	  describe( f.header('month()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { month: null } }] )") )
				console.log( f.sql('select month() as test from test_table limit 1' ) )
	    })
			const month = moment().month()+1 
	    it( f.text('Should return 1 object with test == '+month), function() {
				const param = { 
					fields: [
						{ test: { month: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(month)
				})
			})
	  })

		// month() value
	  describe( f.header('month() value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { month: '2019-10-04 22:23:00' } }] )") )
				console.log( f.sql('select month() as test from test_table limit 1' ) )
	    })
			const month = moment('2019-10-04 22:23:00').month()+1 
	    it( f.text('Should return 1 object with test == '+month), function() {
				const param = { 
					fields: [
						{ test: { month: '2019-10-04 22:23:00' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(month)
				})
			})
	  })

	})

}

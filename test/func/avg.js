/**
 * crudder test
 *
 * @copyright Copyright (c) 2019 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.section('avg'), function() {

		// avg() on field
	  describe( f.header('avg() on field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['first_name', { test: { avg: ':int_value' } }} )") )
				console.log( f.sql('select first_name, avg(int_value) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test > 53.3 and < 53.4'), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { avg: ':int_value' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseFloat(res.test) ).to.be.closeTo(53.3, 53.4)
				})
			})
	  })

		// avg() alias average()
	  describe( f.header('avg() alias average()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['first_name', { test: { average: ':int_value' } }} )") )
				console.log( f.sql('select first_name, avg(int_value) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test > 53.3 and < 53.4'), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { average: ':int_value' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseFloat(res.test) ).to.be.closeTo(53.3, 53.4)
				})
			})
	  })

	})

}

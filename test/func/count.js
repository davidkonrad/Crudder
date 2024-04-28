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

	describe( f.section('count'), function() {

		// count() field
	  describe( f.header('count() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['first_name', { test: { count: ':float_value' } }] )") )
				console.log( f.sql('select first_name, count(float_value) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 2'), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { count: ':float_value' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(2)
				})
			})
	  })

		// count() *
	  describe( f.header('count() *'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['first_name', { test: { count: '*' } }] )") )
				console.log( f.sql('select first_name, count(*) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 3'), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { count: '*' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(3)
				})
			})
	  })


	})

}

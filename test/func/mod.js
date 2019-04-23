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

	describe( f.section('mod'), function() {

		// mod() value, divisotr
	  describe( f.header('mod() value, divisor'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: ['first_name', { test: { mod: [100, 42] }}] })") )
				console.log( f.sql('select first_name, mod(100, 42) as test from test_table where id = 1 limit 1 ' ) )
	    })
	    it( f.text('Should return 1 object with test == 16'), function() {
				const param = { 
					fields: [
						'first_name', 
						{ test: { mod: [100, 42] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(16)
				})
			})
	  })

		// mod() field, divisotr
	  describe( f.header('mod() field, divisor'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: ['first_name', { test: { mod: [':int_value', 5] }}] })") )
				console.log( f.sql('select first_name, mod(int_value, 42) as test from test_table where id = 1 limit 1 ' ) )
	    })
	    it( f.text('Should return 1 object with test == 2'), function() {
				const param = { 
					fields: [
						'first_name', 
						{ test: { mod: [':int_value', 5] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(2)
				})
			})
	  })

	})

}

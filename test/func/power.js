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

	describe( f.section('power'), function() {

		// power() value, exponent
	  describe( f.header('power() value, exponent'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { power: [3, 3] }} ]} )") )
				console.log( f.sql('select last_name, power(3,3) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 27'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { power: [3, 3] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(27)
				})
			})
	  })

		// power() field, exponent
	  describe( f.header('power() field, exponent'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 2 }, { fields: [{ test: { power: [':int_value', 3] }} ]} )") )
				console.log( f.sql('select last_name, power(int_value,3) as test from test_table where id = 2' ) )
	    })
	    it( f.text('Should return 1 object with test == 2197'), function() {
				const param = { 
					fields: [
						{ test: { power: [':int_value', 3] } }
					]
				}
				return crud.getOne('test_table', { id: 2 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(2197)
				})
			})
	  })

		// power() "field", no exponent
	  describe( f.header('power() "field", no exponent'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 2 }, { fields: [{ test: { power: ':int_value' }} ]} )") )
				console.log( f.sql('select last_name, power(int_value) as test from test_table where id = 2' ) )
	    })
 	    it( f.text('Should return 1 object with { error: msg }'), function() {
				const param = { 
					fields: [
						{ test: { power: ':int_value' } }
					]
				}
				return crud.getOne('test_table', { id: 2 }, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
	  })

		// power() [field], no exponent
	  describe( f.header('power() [field], no exponent'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 2 }, { fields: [{ test: { power: [':int_value'] }} ]} )") )
				console.log( f.sql('select last_name, power(int_value) as test from test_table where id = 2' ) )
	    })
 	    it( f.text('Should return 1 object with { error: msg }'), function() {
				const param = { 
					fields: [
						{ test: { power: [':int_value'] } }
					]
				}
				return crud.getOne('test_table', { id: 2 }, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
	  })

		// power() null
	  describe( f.header('power() null'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 2 }, { fields: [{ test: { power: null }} ]} )") )
				console.log( f.sql('select last_name, power(int_value) as test from test_table where id = 2' ) )
	    })
 	    it( f.text('Should return 1 object with { error: msg }'), function() {
				const param = { 
					fields: [
						{ test: { power: null } }
					]
				}
				return crud.getOne('test_table', { id: 2 }, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
	  })


	})

}

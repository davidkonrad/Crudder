/**
 * crudder test
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionMath('abs'), function() {

		// abs() value
	  describe( f.header('abs() value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { abs: '-42' } }} )") )
				console.log( f.sql('select last_name, abs("-42") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 42'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { abs: '-42' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					//SQLite insist on returning 42.0 
					expect( parseInt(res.test) ).to.equal(42)
				})
			})
	  })

		// abs() field
	  describe( f.header('abs() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { abs: ':float_value }} ] })") )
				console.log( f.sql('select abs(float_value) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 42.42 '), function() {
				const param = { 
					fields: [
						{ test: { abs: ':float_value' } }
					]
				}
				return crud.getOne('test_table', { id : 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('42.42')
				})

			})
	  })

		// abs() function
	  describe( f.header('abs() function'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { }, { fields: [{ test: { abs: '-pi()' }} ] })") )
				console.log( f.sql('select abs(-pi()) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test ~~ 3.1415 '), function() {
				const param = { 
					fields: [
						{ test: { abs: '-pi()' } }
					]
				}
				return crud.getOne('test_table', { id : 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test.substring(0,6) ).to.equal('3.1415')
				})

			})
	  })

	})

}

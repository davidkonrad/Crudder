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

	describe( f.section('lower'), function() {

		// lower() string
	  describe( f.header('lower() string'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { lower: 'ABC' } }} )") )
				console.log( f.sql('select last_name, lower("ABC") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == "abc"'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { lower: 'ABC' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('abc')
				})
			})
	  })

		// lower() on field
	  describe( f.header('lower() on field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: ['first_name', { test: { lower: ':last_name' } }} )") )
				console.log( f.sql('select last_name, lower(first_name) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == dent'), function() {
				const param = { 
					fields: [
						'first_name', 
						{ test: { lower: ':last_name' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('dent')
				})
			})
	  })

		// lcase() alias on field
	  describe( f.header('lower() alias lcase() on field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { lcase: ':last_name' } }} )") )
				console.log( f.sql('select last_name, lcase(last_name) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == dent'), function() {
				const param = { 
					fields: [
						{ test: { lcase: ':last_name' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('dent')
				})
			})
	  })


	})

}

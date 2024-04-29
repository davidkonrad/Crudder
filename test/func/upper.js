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

	describe( f.section('upper'), function() {

		// upper() string
	  describe( f.header('upper() string'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { upper: 'abc' } }} )") )
				console.log( f.sql('select last_name, upper("abc") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == "ABC"'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { upper: 'abc' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('ABC')
				})
			})
	  })

		// upper() on field
	  describe( f.header('upper() on field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: ['last_name', { test: { upper: ':last_name' }} ]} )") )
				console.log( f.sql('select last_name, upper(last_name) as test from test_table where id = 1 limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == DENT'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { upper: ':last_name' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('DENT')
				})
			})
	  })

		// upper() alias ucase() on field
	  describe( f.header('upper() alias ucase() on field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { ucase: ':last_name' }} ]} )") )
				console.log( f.sql('select ucase(last_name) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == DENT'), function() {
				const param = { 
					fields: [
						{ test: { ucase: ':last_name' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('DENT')
				})
			})
	  })

	})

}

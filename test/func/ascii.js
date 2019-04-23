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

	describe( f.section('ascii'), function() {

		// ascii() value
	  describe( f.header('ascii() value'), function() {
			before(function() {
				console.log( f.code("crud.readOne('test_table', {}, { fields: [{ test: { ascii: 'abc' }} ]} )") )
				console.log( f.sql('select ascii("abc") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 97'), function() {
				const param = { 
					fields: [
						{ test: { ascii: 'abc' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(97) //a
				})
			})
	  })

		// ascii() field
	  describe( f.header('ascii() field'), function() {
			before(function() {
				console.log( f.code("crud.readOne('test_table', { id: 1 }, { fields: [{ test: { ascii: ':first_name' }} ]} )") )
				console.log( f.sql('select ascii(first_name) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 65'), function() {
				const param = { 
					fields: [
						{ test: { ascii: ':first_name' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(65) //A
				})
			})
	  })

		// ascii() null
	  describe( f.header('ascii() null'), function() {
			before(function() {
				console.log( f.code("crud.readOne('test_table', { id: 1 }, { fields: [{ test: { ascii: null }} ]} )") )
				console.log( f.sql('select ascii(first_name) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 0'), function() {
				const param = { 
					fields: [
						{ test: { ascii: null } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(0) //no char
				})
			})
	  })


	})

}

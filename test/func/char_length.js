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

	describe( f.section('char_length'), function() {

		// char_length() string
	  describe( f.header('char_length() string'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { char_length: 'abcdefghi' } }} )") )
				console.log( f.sql('select last_name, char_length("abcbdefghi") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 9'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { char_length: 'abcdefghi' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(9)
				})
			})
	  })

		// char_length() field
	  describe( f.header('char_length() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { char_length: ':last_name' } }} )") )
				console.log( f.sql('select last_name, char_length(last_name) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 4'), function() {
				const param = { 
					fields: [
						{ test: { char_length: ':last_name' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(4)
				})
			})
	  })

		// character_length() alias field
	  describe( f.header('char_length() alias character_length() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { character_length: ':last_name' } }} )") )
				console.log( f.sql('select last_name, character_length(last_name) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 4'), function() {
				const param = { 
					fields: [
						{ test: { character_length: ':last_name' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(4)
				})
			})
	  })

	})

}

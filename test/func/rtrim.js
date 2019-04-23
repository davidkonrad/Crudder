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

	describe( f.section('rtrim'), function() {

		// rtrim() string
	  describe( f.header('rtrim() string'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { rtrim: 'abc  ' } }} )") )
				console.log( f.sql('select last_name, ltrim("abc  ") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == abc'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { rtrim: 'abc  ' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('abc')
				})
			})
	  })

		// rtrim() with pattern
	  describe( f.header('rtrim() with pattern'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { rtrim: ['abc@@@', '@'] } }} )") )
				console.log( f.sql('select last_name, rtrim("abc@@@", "@") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == abc'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { rtrim: ['abc@@@', '@'] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('abc')
				})
			})
	  })

	})

}

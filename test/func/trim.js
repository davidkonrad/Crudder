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

	describe( f.section('trim'), function() {

		// trim() string
	  describe( f.header('trim() string'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { trim: '  abc  ' } }} )") )
				console.log( f.sql('select last_name, trim("  abc  ") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == abc'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { trim: '   abc   ' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('abc')
				})
			})
	  })

		// trim() with pattern
	  describe( f.header('trim() with pattern'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { trim: ['@@@abc@@@', '@'] } }] })") )
				console.log( f.sql('select last_name, trim("@@@abc@@@", "@") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == abc'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { trim: ['@@@abc@@@', '@'] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('abc')
				})
			})
	  })

		// trim() field
	  describe( f.header('trim() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 3 }, { fields: [{ test: { trim: ':last_name' }} ] })") )
				console.log( f.sql('select trim(last_name) as test from test_table where id = 3' ) )
	    })
	    it( f.text('Should return 1 object with test == Dent'), function() {
				const param = { 
					fields: [
						{ test: { trim: ':last_name' } }
					]
				}
				return crud.getOne('test_table', { id: 3 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Dent')
				})
			})
	  })


	})

}

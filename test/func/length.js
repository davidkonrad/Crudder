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

	describe( f.section('length'), function() {

		// length() string
	  describe( f.header('length() string'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { length: 'abcdefghi' } }} )") )
				console.log( f.sql('select last_name, length("abcbdefghi") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 9'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { length: 'abcdefghi' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(9)
				})
			})
	  })

		// length() field
	  describe( f.header('length() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: ['last_name', { test: { length: ':first_name' } }])") )
				console.log( f.sql('select last_name, length(first_name) as test from test_table where id = 1 limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 6 '), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { length: ':first_name' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(6)
				})
			})
	  })


	})

}

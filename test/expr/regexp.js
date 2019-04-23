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

	describe( f.sectionExpr('regexp'), function() {

		// regexp pattern 
	  describe( f.header('regexp pattern'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { last_name: { regexp: 'e$' }} )") )
				console.log( f.sql('select * from test_table where last_name regexp "e$" limit 1' ) )
	    })
	    it( f.text('Should return 1 row'), function() {
				const param = { 
					last_name: { regexp: 'e$' }
				}
				return crud.get('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
				})
			})
	  })

/*
		// regexp in where clause
	  describe( f.header('regexp in where clause'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { first_name: { regexp: '^a' } } )") )
				console.log( f.sql('select first_name regexp "^a" as test from test_table' ) )
	    })
	    it( f.text('Should return 2 rows'), function() {
				const param = { 
					first_name: { regexp: '^a' }
				}
				return crud.get('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
	  })
*/

	})

}

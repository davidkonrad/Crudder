/**
 * crudder test
 *
 * @copyright Copyright (c) 2019-  D.Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.section('lpad'), function() {

		// lpad() string
	  describe( f.header('lpad() string'), function() {
			//code
      let code = `crud.getOne('test_table', { id: 1 }, { 
     fields: [ 'first_name', { test: { lpad: ['ABC', 10, '.'] }} ] 
   })`

			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select first_name, lpad(last_name, 10, ".") as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == .......ABC'), function() {
				const param = { 
					fields: [
						'first_name', 
						{ test: { lpad: ['ABC', 10, '.'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('.......ABC')
				})
			})
	  })

		// lpad() field
	  describe( f.header('lpad() field'), function() {
			//code
      let code = `crud.getOne('test_table', { id: 1 }, 
     fields: [
       'first_name', 
       { test: { lpad: [':last_name', 10, '.'] } }
     ]
   })`

			before(function() {
				//console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: ['first_name', { test: { lpad: [':last_name', 10, '.'] }}] })") )
				console.log( f.code( code ))
				console.log( f.sql('select first_name, lpad(last_name, 10, ".") as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == ......Dent'), function() {
				const param = { 
					fields: [
						'first_name', 
						{ test: { lpad: [':last_name', 10, '.'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('......Dent')
				})
			})
	  })

		// lpad() null
	  describe( f.header('lpad() null'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: ['first_name', { test: { lpad: null }}] })") )
				console.log( f.sql('select first_name, lpad(last_name, 10, ".") as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with { failed : msg }'), function() {
				const param = { 
					fields: [
						'first_name', 
						{ test: { lpad: null } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					//we expect both here
					//if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.exist
				})
			})
	  })

	})

}

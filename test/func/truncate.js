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

	describe( f.section('truncate'), function() {

		// truncate() value, dec
	  describe( f.header('truncate() value, decimal'), function() {
			//code
      let code = `crud.getOne('test_table', {}, { 
     fields: [
       { test: { truncate: [3.141592653589793238413, 3] } }
     ]
   })`
			before(function() {
				//console.log( f.code("crud.getOne('test_table', {}, { fields: [ last_name, { test: { truncate: [3.141592653589793238413, 3] }} ]} )") )
				console.log( f.code( code ))
				console.log( f.sql('select last_name, truncate(3.141592653589793238413, 3) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 3.141'), function() {
				const param = { 
					fields: [
						{ test: { truncate: [3.141592653589793238413, 3] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('3.141')
				})
			})
	  })

		// truncate() null
	  describe( f.header('truncate() null'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { last_name, fields: [{ test: { truncate: null ]} )") )
				console.log( f.sql('select last_name, truncate(null) as test from test_table limit 1' ) )
	    })
 	    it( f.text('Should return 1 object with { error: message }'), function() {
				const param = { 
					fields: [
						{ test: { truncate: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
	  })

		// trunc() alias value, dec
	  describe( f.header('trunc() alias value, decimal'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { truncate: [1.23456789, 1] }} ]} )") )
				console.log( f.sql('select last_name, trunc(1.23456789, 1) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 1.2'), function() {
				const param = { 
					fields: [
						{ test: { trunc: [1.23456789, 1] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('1.2')
				})
			})
	  })


	})

}

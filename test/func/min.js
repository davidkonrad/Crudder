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

	describe( f.section('min'), function() {

		// min() field
	  describe( f.header('min() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { min: ':int_value' } }] })") )
				console.log( f.sql('select min(int_value) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 13'), function() {
				const param = { 
					fields: [
						{ test: { min: ':int_value' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(13)
				})
			})
	  })

		// min() null
	  describe( f.header('min() null'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { min: null } }] })") )
				console.log( f.sql('select min(null) as test from test_table limit 1' ) )
	    })
 	    it( f.text('Should return 1 object with { error: msg }'), function() {
				const param = { 
					fields: [
						{ test: { min: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
	  })


	})

}

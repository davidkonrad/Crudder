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

	describe( f.section('sqrt'), function() {

		// sqrt() string
	  describe( f.header('sqrt() value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { sqrt: 16 } }} )") )
				console.log( f.sql('select last_name, sqrt(16) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 4'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { sqrt: 16 } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('4')
				})
			})
	  })

		// sqrt() field
	  describe( f.header('sqrt() field'), function() {
			before(function() {
				console.log( f.code("crud.readOne('test_table', { id: 3 }, { fields: [{ test: { sqrt: ':int_value' } }} )") )
				console.log( f.sql('select sqrt(int_value) as test from test_table where id = 3' ) )
	    })
	    it( f.text('Should return 1 object with test ~~ 10'), function() {
				const param = { 
					fields: [
						{ test: { sqrt: ':int_value' } }
					]
				}
				return crud.readOne('test_table', { id: 3 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( Math.round(res.test) ).to.equal(10)
				})
			})
	  })

	})

}

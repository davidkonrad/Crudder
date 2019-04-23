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

	describe( f.section('max'), function() {

		// max() field
	  describe( f.header('max() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { max: ':int_value' } }] })") )
				console.log( f.sql('select max(int_value) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 105'), function() {
				const param = { 
					fields: [
						{ test: { max: ':int_value' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(105)
				})
			})
	  })


	})

}

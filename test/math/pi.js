/**
 * crudder test
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionMath('pi'), function() {

		// pi() 
	  describe( f.header('pi()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { pi: null } }] })") )
				console.log( f.sql('select pi() as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test.substring(0,6) == 3.1415'), function() {
				const param = { 
					fields: [
						{ test: { pi: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test.substring(0,6) ).to.equal('3.1415')
				})
			})
	  })


	})

}

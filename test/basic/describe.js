/**
 * crudder test
 *
 * @copyright Copyright (c) 2019-21 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionBasic('describe'), function() {

		// describe() table exists 
	  describe( f.header('describe() table exists '), function() {
			before(function() {
				console.log( f.code("crud.describe('test_table')" ) )
				console.log( f.sql('[desc] test_table' ) )
	    })
	    it( f.text('Should return 6 rows'), function(){
				return crud.describe('test_table').then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(6)
				})
			})
	  })

		// describe() none existing table
	  describe( f.header('describe() none existing table'), function() {
			before(function() {
				console.log( f.code("crud.describe('imaginary_table')" ) )
				console.log( f.sql('[desc] imaginary_table' ) )
	    })
	    it( f.text('Should return object with describeError == message'), function(){
				return crud.describe('imaginary_table').then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.describeError ).to.be.a('string')
				})
			})
	  })

	})

}

/**
 * Crudder test
 *
 * (c) 2019- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionStructures('prepared'), function() {

		// prepared() TestHello() 
		describe( f.header('prepared() TestHello()'), function() {
			it( f.text('Should return object { "hello": "world" } '), function(){
				return crud.prepared('TestHello').then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res ).to.eql( { "Hello": "world" } )
				})
			})
		})

		// prepared() TestBool() 
		describe( f.header('prepared() TestBool()'), function() {
			it( f.text('Should return object { "TestBool": true } '), function(){
				return crud.prepared('TestBool').then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res ).to.eql( { "TestBool": true } )
				})
			})
		})

		// prepared() none existing function 
		describe( f.header('prepared() none existing function'), function() {
			it( f.text('Should return object { failed: prepared } '), function(){
				return crud.prepared('echo', { int: 42 } ).then(function(res) {
					if (res && res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.failed ).to.equal( "prepared" )
				})
			})
		})

		// prepared() TestParam() 
		describe( f.header('prepared() TestParam()'), function() {
			it( f.text('Should return object { "id": "42" } '), function(){
				return crud.prepared('TestParam', { id: 42 } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res ).to.eql( { "id": "42" } )
				})
			})
		})

		// prepared() TestParam() with missing / bad param
		describe( f.header('prepared() TestParam() with missing / bad param'), function() {
			it( f.text('Should return object with id = false '), function(){
				return crud.prepared('TestParam', { a: 'param' } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.id ).to.equal(false)
				})
			})
		})

		// prepared() TestAPIa() 
		describe( f.header('prepared() TestAPIa(), return SQL statement'), function() {
			it( f.text('Should return row with { "first_name": "Arthur", "last_name": "Dent" }'), function(){
				return crud.prepared('TestAPIa', { id: 1 } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res[0] ).to.eql( { "first_name": "Arthur", "last_name": "Dent" } )
				})
			})
		})

		// prepared() TestAPIb()
		describe( f.header('prepared() TestAPIb(), return SQL API result'), function() {
			it( f.text('Should return row with { "first_name": "Arthur", "last_name": "Dent" }'), function(){
				return crud.prepared('TestAPIb', { id: 1 } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res[0] ).to.eql( { "first_name": "Arthur", "last_name": "Dent" } )
				})
			})
		})

		// prepared() TestNoOutputOrReturn
		describe( f.header('prepared() TestNoOutputOrReturn'), function() {
			it( f.text("Should return row with { TestNoOutputOrReturn: 'Not set' }"), function(){
				return crud.prepared('TestNoOutputOrReturn').then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.TestNoOutputOrReturn ).to.eql( 'Not set' )
				})
			})
		})

	})

}

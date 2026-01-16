/**
 * crudder test
 *
 * 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionStructures('get() tests'), function() {

// get empty dataset (should always return at least an empty array)
		describe( f.header('get, empty dataset should always return empty array'), function() {
			it( f.text('Should return empty array'), function(){
				const selectParams = { 
					fields: [
							'float_value', 
							'first_name', 
						{ test: { sum: ':int_value' } }
					],
				  groupBy: 'int_value', 
					having: { float_value: { gt: 300 }}
				}
				return crud.get('test_table', {}, selectParams ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.constructor ).to.equal(Array)
				})
			})
		})

// getOne empty dataset (should always return at least an empty object)
		describe( f.header('getOne, empty dataset should always return empty object'), function() {
			it( f.text('Should return empty object'), function(){
				const selectParams = { 
					fields: [
							'float_value', 
							'first_name', 
						{ test: { sum: ':int_value' } }
					],
				  groupBy: 'int_value', 
					having: { float_value: { gt: 300 }}
				}
				return crud.getOne('test_table', {}, selectParams ).then(function(res) {
					if ( res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.constructor ).to.equal(Object)
				})
			})
		})

// get distinct 
		describe( f.header('get distinct'), function() {
			it( f.text('Should return 2 rows'), function(){
				const selectParams = { 
					distinct: true,
					fields: { firstname: { trim: ':first_name' }}
				}
				return crud.get('test_table', { }, selectParams ).then(function(res) {
					if ( res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
		})

	})

}

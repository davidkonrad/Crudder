/**
 * crudder test
 *
 * @copyright Copyright (c) 2024- David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionStructures('and, or tests'), function() {

		// and param
		describe( f.header('simple and'), function() {
			it( f.text('Should return 0 rows'), function() {
				const whereParams = { 
					first_name: 'John', 
					and: [{ 'last_name': 'Dent' }]
				}
				return crud.get('test_table', whereParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(0)
				})
			})
		})

		// or param
		describe( f.header('simple or'), function() {
			it( f.text('Should return 2 rows'), function() {
				const whereParams = { 
					first_name: 'John', 
					or: [{ 'last_name': 'Dent' }]
				}
				return crud.get('test_table', whereParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
		})

		// wherer param
		describe( f.header('simple where'), function() {
			it( f.text('Should return 1 row'), function() {
				const whereParams = { 
					where: [{ monthname: ':date_value', eq: 'December' }]
				}
				return crud.get('test_table', whereParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
				})
			})
		})

	})

}

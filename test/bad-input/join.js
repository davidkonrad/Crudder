/**
 * crudder test
 *
 * (c) 2026-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionBadInput('Bad join definitions'), function() {

		// missing table
		describe( f.header('missing table definition'), function() {
			it( f.text('Should return { parseError: "join: a `table` is required .." }'), function(){
				const selectParams = {
					rightJoin: { on: ['foo', 'bar'] }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.parseError ).to.exist
				})
			})
		})

		// on is string (or other type than array)
		describe( f.header('bad join definition, on is not an array with two items'), function() {
			it( f.text('Should return { parseError: "join: `on` must be an array .." }'), function(){
				const selectParams = {
					join: { table: 'rel_table', on: 'foo, bar' }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.parseError ).to.exist
				})
			})
		})

		// neither on or using are defined 
		describe( f.header('bad join definition, neither on or using are defined '), function() {
			it( f.text('Should return { parseError: "join: `on` or `using` required .." }'), function(){
				const selectParams = {
					leftJoin: { table: 'rel_table' }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.parseError ).to.exist
				})
			})
		})

	})

}

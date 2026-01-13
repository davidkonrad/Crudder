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

	describe( f.sectionJoin('inner join'), function() {

		// basic inner join
		describe( f.header('inner join '), function() {
			it( f.text('Should return 3 rows'), function(){
				const selectParams = {
					innerJoin: { table: 'rel_table', on: ['table_id', 'id' ] }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(3)
				})
			})
		})

		// inner join with fields def array
		describe( f.header('inner join with fields def (array)'), function() {
			it( f.text('Should return 3 rows with first row having text_value == "Related to test_table id #1"'), function() {
				const selectParams = {
					innerJoin: { table: 'rel_table', on: ['table_id', 'id'], fields: ['text_value'] }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res[0].text_value ).to.equal('Related to test_table id #1')
				})
			})
		})

		// inner join with fields def array, alias
		describe( f.header('inner join with fields def (array, alias)'), function() {
			it( f.text('Should return 3 rows with first row having alias_value == "Related to test_table id #1"'), function() {
				const selectParams = {
					innerJoin: { table: 'rel_table', on: ['table_id', 'id'], fields: [{ alias_value: ':text_value' }] }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res[0].alias_value ).to.equal('Related to test_table id #1')
				})
			})
		})

		// inner join with fields def object, alias
		describe( f.header('inner join with fields def (object, alias)'), function() {
			it( f.text('Should return 3 rows with first row having alias_value == "Related to test_table id #1"'), function() {
				const selectParams = {
					innerJoin: { table: 'rel_table', on: ['table_id', 'id'], fields: { alias_value: ':text_value' } }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res[0].alias_value ).to.equal('Related to test_table id #1')
				})
			})
		})

	})

}

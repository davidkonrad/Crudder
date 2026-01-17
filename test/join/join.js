/**
 * crudder test
 *
 * (c) 2020-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionJoin('join'), function() {

		// basic 
		describe( f.header('basic join '), function() {
			it( f.text('Should return 3 rows'), function(){
				const selectParams = {
					join: { table: 'rel_table', on: ['table_id', 'id' ] }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(3)
				})
			})
		})

		// join definition with field alias
		describe( f.header('join with field alias'), function() {
			it( f.text('Should return 3 rows'), function(){
				const selectParams = {
					fields: [ { test: { substr: [':first_name', 1, 3] }}, 'last_name' ],
					join: { table: 'rel_table', on: ['table_id', 'id'] }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(3)
				})
			})
		})

		// multiple join
		describe( f.header('multiple join'), function() {
			it( f.text('Should return 2 rows with forst row having json == {"qwerty":"Test"}'), function(){
				const selectParams = {
					fields: [ { test: { substr: [':first_name', 1, 3] }}, 'last_name' ],
					join: [
						{ table: 'rel_table', on: ['table_id', 'id'], fields: ['text_value'] },
						{ table: 'json_table', on: ['table_id', 'id'], fields: ['json'] },
					]
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
					expect( res[0].json ).to.equal('{"qwerty":"Test"}')
				})
			})
		})

	})

}

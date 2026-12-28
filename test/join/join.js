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

		describe( f.header('join using shared columns'), function() {
			it( f.text('matches rows on a single shared column'), function() {
				return crud.get('test_table', {}, {
					join: { table: 'rel_table', using: 'id' }
				}).then(function(res) {
					expect(res).to.have.length(3)
				})
			})

			it( f.text('requires all shared columns to match in a join array'), function() {
				return crud.get('rel_table', {}, {
					innerJoin: [{ table: 'json_table', using: ['id', 'table_id'] }]
				}).then(function(res) {
					expect(res).to.have.length(1)
					expect(res[0].json).to.equal('{"qwerty":"Test"}')
				})
			})

			it( f.text('rejects conflicting join conditions'), function() {
				return crud.get('test_table', {}, {
					join: { table: 'rel_table', using: 'id', on: ['table_id', 'id'] }
				}).then(function(res) {
					expect(res.parseError).to.exist
				})
			})

			it( f.text('rejects qualified names in a USING list'), function() {
				return crud.get('test_table', {}, {
					join: { table: 'rel_table', using: ['id', 'main.table_id'] }
				}).then(function(res) {
					expect(res.parseError).to.exist
				})
			})

			it( f.text('rejects USING with a cross join'), function() {
				return crud.get('test_table', {}, {
					crossJoin: { table: 'rel_table', using: 'id' }
				}).then(function(res) {
					expect(res.parseError).to.exist
				})
			})

			it( f.text('rejects an empty column list in a join array'), function() {
				return crud.get('test_table', {}, {
					join: [{ table: 'rel_table', using: [] }]
				}).then(function(res) {
					expect(res.parseError).to.exist
				})
			})
		})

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
					orderBy: 'j2.id',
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

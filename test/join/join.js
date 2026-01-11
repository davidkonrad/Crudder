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
			const sql = 'select main.*, lj1.* from test_table main left join rel_table lj1 on lj1.table_id = main.id '
			const code =  "crud.get('test_table', {}, { join: { table: 'rel_table', on: ['table_id', 'id' ] }})"
			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
			})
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

		// bad join definition, on is a string
		describe( f.header('bad join definition, on is a string'), function() {
			const sql = 'select main.*, lj1.* from test_table main left join rel_table lj1'
			const code =  "crud.get('test_table', {}, { join: { table: 'rel_table' }})"
			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
			})
			it( f.text('Should return 3 rows'), function(){
				const selectParams = {
					join: { table: 'rel_table', on: 'foo,bar' }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(3)
				})
			})
		})

		// join definition with field alias
		describe( f.header('join with field alias'), function() {
			const sql = 'select main.*, lj1.text_value as test from test_table main left join rel_table lj1 on lj1.table_id = main.id'
			const code =  "crud.get('test_table', {}, { join: { table: 'rel_table' }})"
			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
			})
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
			const sql = 'select substr(`first_name`,"1","3") as `test`, main.`last_name`, j1.`text_value`, j2.`json` from `test_table` as main '
			const code =  `crud.get('test_table', {}, {
  fields: [ { test: { substr: [':first_name', 1, 3] }}, 'last_name' ],
  join: [
    { table: 'rel_table', on: ['table_id', 'id'], fields: ['text_value'] },
    { table: 'json_table', on: ['table_id', 'id'], fields: ['json'] },
  ]})`

			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
			})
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

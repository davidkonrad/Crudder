/**
 * crudder test
 *
 * (c) 2024-  David Konrad,  <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionBasic('populate json_table'), function() {

		describe( f.header('insert #1 object'), function() {
			const json = JSON.stringify({ qwerty: "Test" })
			before(function() {
				console.log( f.code("crud.insert('json_table', { table_id: 1, json: '" + json + "' } })" ) )
				console.log( f.sql("insert into json_table (table_id, json) values(1, 'Related to test_table id #1')" ) )
			})
			it( f.text('Should return object with insertRecord == 1'), function(){
				return crud.insert('json_table', { table_id: 1, json: json } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.insertRecord ).to.equal('1')
				})
			})
		})

		describe( f.header('insert #2 array'), function() {
			const json = JSON.stringify({
				name: 'second record',
				values: [
					{ key1: 'value 1' },
					{ key2: 'value 2' },
					{ key3: 'value 3' },
				]
			})
			const code = `crud.insert('json_table', { 
  table_id: 2, 
  json: '${json}'
})`
			const sql = `insert into json_table (table_id, json) 
values(1, '${json}')`

			before(function() {
				console.log( f.code( code ) )
				console.log( f.sql( sql ) )
			})
			it( f.text('Should return object with insertRecord == 2'), function(){
				return crud.insert('json_table', { table_id: 1, json: json } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.insertRecord ).to.equal('2')
				})
			})
		})

	})

}

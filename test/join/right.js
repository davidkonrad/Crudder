/**
 * crudder test
 *
 * @copyright Copyright (c) 2020-  D.Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionJoin('right join'), function() {

		// basic 
	  describe( f.header('generic right join '), function() {

			const sql = 'select main.*, lj1.* from test_table main right join rel_table lj1 on lj1.table_id = main.id '
			const code =  "crud.get('test_table', {}, { rightJoin: { table: 'rel_table', on: ['table_id', 'id' ] } }"
			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
	    })
	    it( f.text('Should return 4 rows'), function(){
				const selectParams = {
					rightJoin: { table: 'rel_table', on: ['table_id', 'id' ] }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(4)
				})
			})
	  })

		// right join with params
	  describe( f.header('right join with where clause'), function() {

			const sql = 'select main.*, rj1.* from test_table main right join rel_table lj1 on lj1.table_id = main.id where main.last_name = "Doe"'
			const code =  "crud.get('test_table', { last_name: 'Doe' }, { rightJoin: { table: 'rel_table', on: ['table_id', 'id' ] } }"
			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
	    })
	    it( f.text('Should return 2 rows'), function(){
				const selectParams = {
					rightJoin: { table: 'rel_table', on: ['table_id', 'id' ] },
				}
				return crud.get('test_table', { last_name: 'Doe' }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
	  })

/*
		// left join with field definitions
	  describe( f.header('left join with field definitions'), function() {

			const sql = 'select main.first_name, main.last_name, lj1.text_value from test_table main left join rel_table lj1 on lj1.table_id = main.id '
			const code =  "crud.get('test_table', {}, { fields: ['first_name', 'last_name'], leftJoin: { table: 'rel_table', on: ['table_id', 'id' ], fields: ['text_value'] } }"

			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
	    })
	    it( f.text('Should return 4 rows'), function(){
				const selectParams = {
					fields: ['first_name', 'last_name'],
					leftJoin: { table: 'rel_table', on: ['table_id', 'id' ], fields: ['table_id', 'text_value'] }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(4)
				})
			})
	  })

		// left join with where clause and field definitions
	  describe( f.header('left join with where clause and field definitions'), function() {

			const sql = 'select main.first_name, main.last_name, lj1.text_value from test_table main left join rel_table lj1 on lj1.table_id = main.id '
			const code =  "crud.get('test_table', {}, { fields: ['first_name', 'last_name'], leftJoin: { table: 'rel_table', on: ['table_id', 'id' ], fields: ['text_value'] } }"

			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
	    })
	    it( f.text('Should return 2 rows'), function(){
				const selectParams = {
					fields: ['first_name', 'last_name'],
					leftJoin: { table: 'rel_table', on: ['table_id', 'id' ], fields: ['table_id', 'text_value'] },
				}
				return crud.get('test_table', { last_name: 'Doe' }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
	  })
*/

	})

}

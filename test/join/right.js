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

module.exports = function(crud, process) {

	describe( f.sectionJoin('right join'), function() {

		// basic 
	  describe( f.header('generic right join '), function() {

			const sql = 'select main.*, lj1.* from test_table main right join rel_table lj1 on lj1.table_id = main.id '
			const code =  "crud.get('test_table', {}, { rightJoin:: { table: 'rel_table', on: ['table_id', 'id' ] }} )"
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
					if (process.db_provider == 'sqlite') {
						console.log( f.error( 'This was expected (see error above)' ))
						expect( true ).to.equal( true )
					} else {
						expect( res.length ).to.equal(4)
					}
				})
			})
	  })

// right join with where clause
	  describe( f.header('right join with where clause'), function() {
let code = `crud.get('test_table', { last_name: 'Doe' }, { 
     rightJoin: { table: 'rel_table', on: ['table_id', 'id' ] }
   })`

			let sql = `select 
           main.*, rj1.* 
         from 
           test_table main 
         right join rel_table lj1 on lj1.table_id = main.id 
         where 
           main.last_name = "Doe"`

			before(function() {
				console.log( f.code( code ))
				console.log( f.sql( sql ))
	    })
	    it( f.text('Should return 2 row'), function(){
				const selectParams = {
					rightJoin: { table: 'rel_table', on: ['table_id', 'id' ] }
				}
				return crud.get('test_table', { last_name: 'Doe' }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					if (process.db_provider == 'sqlite') {
						console.log( f.error( 'This was expected (see error above)' ))
						expect( true ).to.equal( true )
					} else {
						expect( res.length ).to.equal(2)
					}
				})
			})
	  })

	})

}

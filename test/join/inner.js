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

	describe( f.sectionJoin('inner join'), function() {

// basic inner join
	  describe( f.header('Basic inner join '), function() {
			const sql = 'select main.*, lj1.* from test_table main left join rel_table lj1 on lj1.table_id = main.id '
			const code =  "crud.get('test_table', {}, { leftJoin: { table: 'rel_table', on: ['table_id', 'id' ] }}"
			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
	    })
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


	})

}

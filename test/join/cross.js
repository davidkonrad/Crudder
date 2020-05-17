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

	describe( f.sectionJoin('cross join'), function() {

// basic cross join
	  describe( f.header('Basic cross join '), function() {
			const sql = 'select main.*, cj1.* from test_table main left join rel_table cj1 on cj1.table_id = main.id '
			const code =  "crud.get('test_table', {}, { leftJoin: { table: 'rel_table', on: ['table_id', 'id' ] }}"
			before(function() {
				console.log( f.code(code) )
				console.log( f.sql(sql) )
	    })
	    it( f.text('Should return 12 rows'), function(){
				const selectParams = {
					crossJoin: { table: 'rel_table' }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(12)
				})
			})
	  })


	})

}

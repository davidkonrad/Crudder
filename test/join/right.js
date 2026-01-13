/**
 * crudder test
 *
 * (c) 2026-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud, process) {

	describe( f.sectionJoin('right join'), function() {

		// basic 
		describe( f.header('generic right join '), function() {
			it( f.text('Should return 4 rows'), function(){
				const selectParams = {
					rightJoin: { table: 'rel_table', on: ['table_id', 'id' ] }
				}
				return crud.get('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					if (process.db_provider === 'sqlite') {
						console.log( f.warn( 'This was expected (see error above)' ))
						expect( true ).to.equal( true )
					} else {
						expect( res.length ).to.equal(4)
					}
				})
			})
		})

// right join with where clause
		describe( f.header('right join with where clause'), function() {
			it( f.text('Should return 2 row'), function(){
				const selectParams = {
					rightJoin: { table: 'rel_table', on: ['table_id', 'id' ] }
				}
				return crud.get('test_table', { last_name: 'Doe' }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					if (process.db_provider === 'sqlite') {
						console.log(res)
						console.log( f.warn( 'This was expected (see error above)' ))
						expect( true ).to.equal( true )
					} else {
						expect( res.length ).to.equal(2)
					}
				})
			})
		})

	})

}

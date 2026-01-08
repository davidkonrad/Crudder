/**
 * crudder test
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionBasic('limit, offset tests'), function() {

// limit 
		describe( f.header('limit 2'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', {}, { limit: 2 } )" ) )
				console.log( f.sql('select * from test_table limit 2' ) )
			})
			it( f.text('Should return 2 rows with first row having last_name == "Dent"'), function(){
				return crud.get('test_table', {}, { limit: 2, orderBy: 'id' }).then(function(res) {
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
					expect( res[0].last_name ).to.equal('Dent')
				})
			})
		})

// offset
		describe( f.header('limit 1, offset 1'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', {}, { limit: 1, offset: 1 } )" ) )
				console.log( f.sql('select * from test_table limit 1 offset 1' ) )
			})
			it( f.text('Should return 1 row with last_name == "Doe"'), function(){
				return crud.get('test_table', {}, { limit: 1, offset: 1, orderBy: 'id' }).then(function(res) {
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
					expect( res[0].last_name ).to.equal('Doe')
				})
			})
		})

	})
}


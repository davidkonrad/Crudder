/**
 * crudder test
 *
 * (c) 2020- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionBasic('update tests'), function() {

// update with no id and no where clause
		describe( f.header('update() with missing id or where clause'), function() {
			before(function() {
				console.log( f.code("crud.update('test_table', { int_value: 100, last_name: 'Konrad' } )" ))
				console.log( f.sql('update test_table set int_value = 100, last_name = "konrad"' ))
			})
			it( f.text('Should return { failed : "updateError", message: ... }'), () => {
				return crud.update('test_table', { int_value: 100, last_name: 'Konrad' } ).then( res=> {
					if (res && res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.failed ).to.be.exist
				})
			})
		})

// update with where 1=1
		describe( f.header('update() with where 1=1'), function() {
			before(function() {
				console.log( f.code("crud.update('test_table', { int_value: 77, last_name: 'Dent', where: [{ 1: 1 }] } )" ))
				console.log( f.sql('update test_table set int_value = 77, last_name = "Dent" where 1=1' ))
			})
			it( f.text('Should return either { failed: "updateError"..} or { recordsUpdated: 0 }'), () => {
				return crud.update('test_table', { int_value: 77, last_name: 'Dent', where: [{ 1: 1 }]  } ).then( res=> {
					if (res && res.error) console.log( f.error( JSON.stringify(res) ) )
					/* 
						--- different correct answers ---
						SQLite does not consider 1=1 (1='1') to target all rows, thus no records are updated
						MySQL consider 1=1 to target all rows, and the action is aborted (failed)
					*/
					expect(res).to.satisfy(function(res) { 
						if (res.hasOwnProperty('recordsUpdated') && res.recordsUpdated === 0) return true // eslint-disable-line no-prototype-builtins
						if (res.failed) return true
						return false
					})
				})
			})
		})

	})

}


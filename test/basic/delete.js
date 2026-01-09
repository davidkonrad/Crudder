/**
 * crudder test
 *
 * @copyright Copyright (c) 2026- David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

//basic delete
	describe( f.sectionBasic('delete'), function() {
		describe( f.header('delete()'), function() {
			before(function() {
				//create() #4
				console.log( f.code("crud.insert('test_table', { first_name: 'delete', last_name: 'me' } ) === #4" ))
				return crud.insert('test_table', { first_name: 'delete', last_name: 'me' } ).then(function() {
					console.log( f.code("crud.delete('test_table', { id: 4 })" ) )
					console.log( f.sql('delete from test_table where id = 4' ) )
				})
			})
			it( f.text('Should return 1 object with recordsDeleted == 1'), function(){
				return crud.delete('test_table', { id: 4 } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.recordsDeleted) ).to.equal(1)
				})
			})
		})

//delete on illegal { key: value }
		describe( f.header('delete using illegal { key: value }'), function() {
			let id = undefined
			before(function() {
				//create() #5
				console.log( f.code("crud.insert('test_table', { first_name: 'delete', last_name: 'me' } ) === #4" ))
				return crud.insert('test_table', { first_name: 'delete', last_name: 'me' } ).then(function(res) {
					id = res.insertRecord //this should be 5
					console.log( f.code("crud.delete('test_table', { first_name: 'delete' } )" ) )
					console.log( f.sql('delete from test_table where first_name = "delete"' ) )
				})
			})
			it( f.text('Should return 1 object with { failed: "deleteError"}'), () => {
				return crud.delete('test_table', { first_name: "delete" } ).then( res => {
					if (res && res.error) console.log( f.error( JSON.stringify(res) ) )
					crud.delete('test_table', { id: id } )
					expect( res.failed ).to.equal('deleteError')
				})
			})
		})


//delete on value in where clause
		describe( f.header('delete using where clause'), function() {
			before(function() {
				//create() #5
				console.log( f.code("crud.insert('test_table', { first_name: 'delete', last_name: 'me' } ) === #4" ))
				return crud.insert('test_table', { first_name: 'delete', last_name: 'me' } ).then(function() {
					console.log( f.code("crud.delete('test_table', { where: [{ first_name: 'delete' }] })" ) )
					console.log( f.sql('delete from test_table where first_name = "delete"' ) )
				})
			})
			it( f.text('Should return 1 object with recordsDeleted == 1'), function(){
				return crud.delete('test_table', { where: [{ first_name: "delete" }] } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.recordsDeleted) ).to.equal(1)
				})
			})
		})

	})

}

/**
 * crudder test
 *
 * @copyright Copyright (c) 2019- David Konrad, davidkonrad at gmail com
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


	/*
		Try some "all positive" examples
		if any of these fo through the test table is emptied
	*/
	describe( f.sectionBasic('delete, catch all positive'), function() {

		describe( f.header('delete() no params'), function() {
			before(function() {
				console.log( f.code("crud.delete('test_table', {} )" ))
				console.log( f.sql("delete from test_table" ))
			})
			it( f.text('Should return 1 object with { failed: "deleteError"} '), function(){
				return crud.delete('test_table', { } ).then(function(res) {
					if (res && res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.failed ).to.be.exist
				})
			})
		})

		describe( f.header('delete() 1=1'), function() {
			before(function() {
				console.log( f.code("crud.delete('test_table', { where: [ { 1: 1 } ]})" ))
				console.log( f.sql("delete from test_table where 1 = 1" ))
			})
			it( f.text('Should return 1 object { failed: "deleteError"} or { recordsDeleted: 0 } '), function(){
				return crud.delete('test_table', { where: [ { 1: 1 } ]} ).then(function(res) {
					if (res && res.error) console.log( f.error( JSON.stringify(res) ) )
					/* 
						--- different correct answers ---
						SQLite does not consider 1=1 (1='1') to target all rows, thus no records are deleted
						MySQL consider 1=1 to target all rows, and the action is aborted (failed)
					*/
					expect(res).to.satisfy(function(res) { 
						if (res.hasOwnProperty('recordsDeleted') && res.recordsDeleted === 0) return true // eslint-disable-line no-prototype-builtins
						if ( res.failed ) return true
						return false
					})
				})
			})
		})

		describe( f.header('delete() 1=2'), function() {
			before(function() {
				console.log( f.code("crud.delete('test_table', { where: [ { 1: 2 } ]})" ))
				console.log( f.sql("delete from test_table where 1 = 2" ))
			})
			it( f.text('Should return 1 object { recordsDeleted: 0 } '), function(){
				return crud.delete('test_table', { where: [ { 1: 2 } ]} ).then(function(res) {
					if (res && res.error || res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.recordsDeleted ).to.equal(0)
				})
			})
		})

		describe( f.header('delete() a=true'), function() {
			before(function() {
				console.log( f.code("crud.delete('test_table', { where: [ { a: true } ]})" ))
				console.log( f.sql('delete from test_table where "a" = true' ))
			})
			it( f.text('Should return 1 object with { failed: "deleteError"} '), function(){
				return crud.delete('test_table', { where: [ { a: true } ]} ).then(function(res) {
					if (res && res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.failed ).to.be.exist
				})
			})
		})

		describe( f.header('delete() 1=true'), function() {
			before(function() {
				console.log( f.code("crud.delete('test_table', { where: [ { 1: true } ]})" ))
				console.log( f.sql('delete from test_table where 1 = "true"' ))
			})
			it( f.text('Should return 1 object with { recordsDeleted: 0 } '), function(){
				return crud.delete('test_table', { where: [ { 1: true } ]} ).then(function(res) {
					if (res && res.error) console.log( f.error( JSON.stringify(res) ) )
					/* 
						--- different correct answers ---
						SQLite, MySQL does not consider 1=true target all rows, thus no records are deleted
						Postgresql consider 1=true to target all rows, and the action is aborted (failed)
					*/
					expect(res).to.satisfy(function(res) { 
						if (res.hasOwnProperty('recordsDeleted') && res.recordsDeleted === 0) return true // eslint-disable-line no-prototype-builtins
						if (res.failed) return true
						return false
					})
				})
			})
		})

		describe( f.header('delete() false=false'), function() {
			before(function() {
				console.log( f.code("crud.delete('test_table', { where: [ { false: false } ]})" ))
				console.log( f.sql('delete from test_table where false = false' ))
			})
			it( f.text('Should return 1 object with { failed: "deleteError"} '), function(){
				return crud.delete('test_table', { where: [ { false: false } ]} ).then(function(res) {
					if (res && res.error) console.log( f.error( JSON.stringify(res) ) )
					/* 
						--- different correct answers ---
						SQLite does not consider false=false (false='false') to target all rows, thus no records are deleted
						MySQL consider false=false to target all rows, and the action is aborted (failed)
					*/
					expect(res).to.satisfy(function(res) { 
						if (res.hasOwnProperty('recordsDeleted') && res.recordsDeleted === 0) return true // eslint-disable-line no-prototype-builtins
						if (res.failed) return true
						return false
					})
				})
			})
		})

		describe( f.header('delete() null = null'), function() {
			before(function() {
				console.log( f.code("crud.delete('test_table', { where: [ { null: null } ]})" ))
				console.log( f.sql('delete from test_table where null = "null"' ))
			})
			it( f.text('Should return 1 object { failed: "deleteError"} '), function(){
				return crud.delete('test_table', { where: [ { null: null } ]} ).then(function(res) {
					if (res && res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.recordsDeleted ).to.equal(0)
				})
			})
		})

	})

}

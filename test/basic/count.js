/**
 * crudder test
 *
 * 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionBasic('count() tests'), function() {

// count() on table
		describe( f.header('count() on table'), function() {
			before(function() {
				console.log( f.code("crud.count('test_table')" ) )
				console.log( f.sql('select count(*) from test_table' ) )
			})
			it( f.text('Should return 1 object with count == 3'), function(){
				return crud.count('test_table').then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.count) ).to.equal(3)
				})
			})
		})

// count() with on table with citerias
		describe( f.header('count() on table with criterias'), function() {
			before(function() {
				console.log( f.code("f.code('crud.count('test_table', { last_name: { like: '%Dent%' } })"))
				console.log( f.sql('select count(*) from test_table where last_name like "%Dent%"' ) )
			})
			it( f.text('Should return 1 object with count == 2'), function(){
				return crud.count('test_table', { last_name: { like: '%Dent%' } }).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.count) ).to.equal(2)
				})
			})
		})

// count() with on table with bad citerias
		describe( f.header('count() on table with bad criterias'), function() {
			before(function() {
				console.log( f.code("f.code('crud.count('test_table', { no_field: { like: '%Dent%' } })"))
				console.log( f.sql('select count(*) from test_table where no_field like "%Dent%"' ) )
			})
			it( f.text('Should return 1 object with error message'), function(){
				return crud.count('test_table', { no_field: { like: '%Dent%' } }).then(function(res) {
					if (res && res.failed ) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.exist
				})
			})
		})

// count() with on specific field 
		describe( f.header('count() on specific field'), function() {
			before(function() {
				console.log( f.code("f.code('crud.count('test_table', { }, { field: 'first_name' })"))
				console.log( f.sql('select count(first_name) from test_table ') )
			})
			it( f.text('Should return 1 object with count == 3'), function(){
				return crud.count('test_table', {}, { field: 'first_name' } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.count) ).to.equal(3)
				})
			})
		})

// count() with on specific field with distinct
		describe( f.header('count() on specific field with distinct'), function() {
			before(function() {
				console.log( f.code("f.code('crud.count('test_table', { }, { field: 'first_name', distinct: true })"))
				console.log( f.sql('select count(distinct first_name) from test_table ') )
			})
			it( f.text('Should return 1 object with count == 1'), function(){
				return crud.count('test_table', {}, { field: 'date_value', distinct: true } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.count) ).to.equal(1)
				})
			})
		})

	})

}

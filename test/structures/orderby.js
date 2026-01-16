/**
 * crudder test
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionStructures('order by tests'), function() {

// order by on field as string
		describe( f.header('order by on field string'), function() {
			it( f.text('Should return 3 rows with first row having int_value == 13'), function(){
				return crud.get('test_table', {}, { orderBy: 'int_value' }).then(function(res) {
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res[0].int_value) ).to.equal(13)
				})
			})
		})

// order by literal 
		describe( f.header('order by literal { field: "field", order: "order" }'), function() {
			it( f.text('Should return 3 rows with first row having int_value == 105'), function(){
				return crud.get('test_table', {}, { orderBy: { field: 'int_value', order: 'desc' }}).then(function(res) {
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res[0].int_value) ).to.equal(105)
				})
			})
		})

// order by literal simple
		describe( f.header('order by literal simple { field: order }'), function() {
			it( f.text('Should return 3 rows with first row having first_name == "John"'), function(){
				return crud.get('test_table', {}, { orderBy: { first_name: 'desc' }}).then(function(res) {
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(3)
					expect( res[0].first_name ).to.equal('John')
				})
			})
		})

// order by, multiple fields
		describe( f.header('order by, multiple fields'), function() {
			it( f.text('Should return 3 records with first row having first_name == "John"'), function(){
				return crud.get('test_table', {}, { 
						orderBy: [
							{ field: 'int_value', order: 'ASC' }, 
							{ field: 'first_name', order: 'DESC' }] 
				}).then(function(res) {
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( res[0].first_name ).to.equal('John')
				})
			})
		})

	})

}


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

	describe( f.sectionBasic('populate rel_table'), function() {

	  describe( f.header('insert #1'), function() {
			before(function() {
				console.log( f.code("crud.insert('rel_table', { table_id: 1, text_value: 'Related to test_table id #1' }  )" ) )
				console.log( f.sql("insert into rel_table (table_id, text_value) values(1, 'Related to test_table id #1')" ) )
	    })
	    it( f.text('Should return object with insertRecord == 1'), function(){
				return crud.insert('rel_table', { table_id: 1, text_value: 'Related to test_table id #1' } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.insertRecord ).to.equal('1')
				})
			})
	  })
	  describe( f.header('insert #2-4'), function() {
			before(function() {
				console.log( f.code("crud.insert('rel_table', { table_id: 2, text_value: 'Related to test_table id #2' }  )" ) )
				console.log( f.sql("insert into rel_table (table_id, text_value) values(2, 'Related to test_table id #2')" ) )
	    })
	    it( f.text('Insert 3 records,- last one should return insertRecord == 3'), async() => {
				return crud.insert('rel_table', { table_id: 2, text_value: 'Related to test_table id #2' } ).then(function(r) {
					console.log(r)
					return crud.insert('rel_table', { table_id: 2, text_value: '2th to relate to test_table id #2' } ).then(function(r) {
						console.log(r)
						return crud.insert('rel_table', { table_id: null, text_value: '#4, answers to no one ...' } ).then(function(res) {
							console.log(res)
							if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
							expect( res.insertRecord ).to.equal('4')
						})
					})
				})

/*
				await crud.insert('rel_table', { table_id: 2, text_value: 'Related to test_table id #2' } )
				await crud.insert('rel_table', { table_id: 2, text_value: '2th to relate to test_table id #2' } )
				return crud.insert('rel_table', { table_id: null, text_value: '#4, answers to no one ...' } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.insertRecord ).to.equal('3')
				})
*/
			})
	  })
	})

}

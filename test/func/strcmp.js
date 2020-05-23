/**
 * crudder test
 *
 * @copyright Copyright (c) 2020-  D. Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud, process) {

	describe( f.section('strcmp'), function() {

		// strcmp() two identical static strings
	  describe( f.header('strcmp() two identical static strings'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [ { test: { strcmp: ['test','test'] }} ]} )") )
				console.log( f.sql('select strcmp("test", "test") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 0'), function() {
				const param = { 
					fields: [
						{ test: { strcmp: ['test', 'test'] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(0) //identical
				})
			})
	  })

		// strcmp() two different static strings
	  describe( f.header('strcmp() two different static strings'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [ { test: { strcmp: ['test','crudder'] }} ]} )") )
				console.log( f.sql('select strcmp("test", "crudder") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 1'), function() {
				const param = { 
					fields: [
						{ test: { strcmp: ['test', 'crudder'] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(1) //not identical
				})
			})
	  })

		// strcmp() compare field and string
	  describe( f.header('strcmp() compare field and static string'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [ { test: { strcmp: [':first_name','Arthur'] }} ]} )") )
				console.log( f.sql('select strcmp(first_name, "Arthur") as test from test_table where id=1 limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 0'), function() {
				const param = { 
					fields: [
						{ test: { strcmp: [':first_name', 'Arthur'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(0) //identical
				})
			})
	  })

		// strcmp() compare two fields
	  describe( f.header('strcmp() compare two fields'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [ { test: { strcmp: [':first_name',':last_name'] }} ]} )") )
				console.log( f.sql('select strcmp(first_name, last_name) as test from test_table where id=1 limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == -1'), function() {
				const param = { 
					fields: [
						{ test: { strcmp: [':first_name', ':last_name'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					//TODO
					//https://dev.mysql.com/doc/refman/8.0/en/string-comparison-functions.html#function_strcmp
					//MySQL return -1 if the first argument is smaller than the second 
					if (res.test && process.db_provider == 'sqlite' || process.db_provider == 'postgresql') res.test = -res.test
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(-1) //not identical
				})
			})
	  })

	})

}

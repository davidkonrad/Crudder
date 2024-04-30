/**
 * Crudder test
 *
 * (c) 2024-  David Konrad <davidkonrad at gmail com>
 *
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.section('group_concat'), function() {

		// group_concat() field
	  describe( f.header('group_concat() on field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [ { test: { group_concat: ':first_name' }}] })") )
				console.log( f.sql('select group_concat(id) as test from test_table' ) )
	    })
	    it( f.text('Should return 1 object with test == "1,2,3"'), function() {
				const param = {
					fields: [
						{ test: { group_concat: ':id' }}
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('1,2,3')
				})
			})
	  })

		// group_concat() separator
	  describe( f.header('group_concat() separator'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [ { test: { group_concat: [':id, '---'] }}] })") )
				console.log( f.sql('select group_concat(id) as test from test_table' ) )
	    })
	    it( f.text('Should return 1 object with test == "1---2---3"'), function() {
				const param = {
					fields: [
						{ test: { group_concat: [':id', '---'] }}
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					console.log(res)
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('1---2---3')
				})
			})
	  })

		// group_concat() without value
	  describe( f.header('group_concat() without value / null'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [ { test: { group_concat: null }}] })") )
				console.log( f.sql('select group_concat() as test from test_table' ) )
	    })
	    it( f.text('Should return error message'), function() {
				const param = {
					fields: [
						{ test: { group_concat: null }}
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.a('string')
				})
			})
	  })

		// group_concat() as string_agg field
	  describe( f.header('group_concat() alias string_agg() on field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [ { test: { string_agg: ':id' }}] })") )
				console.log( f.sql('select group_concat(id) as test from test_table' ) )
	    })
	    it( f.text('Should return 1 object with test == "1,2,3"'), function() {
				const param = {
					fields: [
						{ test: { string_agg: ':id' }}
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('1,2,3')
				})
			})
	  })

	})


}

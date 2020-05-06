/**
 * crudder test
 *
 * @copyright Copyright (c) 2019-  D.Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud, process) {

	describe( f.sectionBasic('bad or odd field definitions'), function() {

	  describe( f.header('use imaginary "echo()" func in field def'), function() {
			const code = "crud.readOne('test_table', {}, { fields: [ first_name, { test: { echo: null }} ]} })"
			const sql = "select first_name, echo() as test from test_table limit 1" 
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql( sql ))
	    })
	    it( f.text('Should return object { error: message } '), function(){
				const param = { fields: [
					'first_name', 
					{ test: { echo: null } }
				]} 
				return crud.readOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
	  })

	  describe( f.header('really odd alias name, treated different in different databases'), function() {
			const code = "crud.readOne('test_table', {}, { fields: [ first_name, { '%¤! _ ': { sqrt: 4 }} ]} })"
			const sql = 'select first_name, sqrt(4) as "%&! _ " from test_table limit 1'
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql( sql ))
	    })
	    it( f.text('Should return { error: message } or valid dataset'), function(){
				const param = { fields: [
					'first_name', 
					{ '%¤! _ ': { sqrt: 4 }}
				]} 
				return crud.readOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					switch (process.db_provider) {
						case 'sqlite':
						case 'mysql':
							expect( res['%¤! _ '] ).to.be.exist
							break
						default :
							expect( res.error ).to.be.exist
							break
					}
				})
			})
	  })

//number as field alias name
	  describe( f.header('legal field definition with number as alias name'), function() {
			const code = "crud.readOne('test_table', {}, { fields: [ first_name, { 42: { sqrt: 4 }} ] })"
			const sql = 'select first_name, sqrt(4) as 42 from test_table limit 1'
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql( sql ))
	    })
	    it( f.text('Should return { error: message } or valid dataset '), function(){
				const param = { fields: [
					'first_name', 
					{ 42: { sqrt: 4 }}
				]} 
				return crud.readOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					switch (process.db_provider) {
						case 'sqlite':
							expect( res['42'] ).to.be.exist
							break
						default :
							expect( res.error ).to.be.exist
							break
					}
				})
			})
	  })

	  describe( f.header('legal field definition with typical reserved words as alias name'), function() {
			const code = "crud.readOne('test_table', {}, { fields: [ first_name, { SELECT: { sqrt: 4 }} ]} })"
			const sql = 'select first_name, sqrt(4) as SELECT from test_table limit 1'
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql( sql ))
	    })
	    it( f.text('Should return { error: message } or valid dataset'), function(){
				const param = { fields: [
					'first_name', 
					{ SELECT: { sqrt: 4 }}
				]} 
				return crud.readOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					switch (process.db_provider) {
						case 'sqlite':
							expect( res.SELECT ).to.be.exist
							break
						case 'postgresql':
							expect( res.select ).to.be.exist
							break
						default :
							expect( res.error ).to.be.exist
							break
					}
				})
			})
	  })

//unicode test
	  describe( f.header('field alias in unicode, i.e table.字段名称'), function() {
			const code = "crud.readOne('test_table', {}, { fields: [ first_name, { '字段名称': { sqrt: 4 }} ]} })"
			const sql = 'select first_name, sqrt(4) as "字段名称" from test_table limit 1'
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql( sql ))
	    })
	    it( f.text('Should return object { error: message } '), function(){
				const param = { fields: [
					'first_name', 
					{ '字段名称': { sqrt: 4 }}
				]} 
				return crud.readOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.字段名称 ).to.be.exist
				})
			})
	  })

	})

}

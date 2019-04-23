/**
 * crudder test
 *
 * @copyright Copyright (c) 2019 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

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

	  describe( f.header('legal field def with really odd alias name'), function() {
			const code = "crud.readOne('test_table', {}, { fields: [ first_name, { '%¤! _ ': { sqrt: 4 }} ]} })"
			const sql = 'select first_name, sqrt(4) as "%&! _ " from test_table limit 1'
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql( sql ))
	    })
	    it( f.text('Should return object { error: message } '), function(){
				const param = { fields: [
					'first_name', 
					{ '%¤! _ ': { sqrt: 4 }}
				]} 
				return crud.readOne('test_table', {}, param).then(function(res) {
					/*
						postgresql: SQLSTATE[42601]: Syntax error
						mysql:  {"first_name":"Arthur","%¤! _ ":"2"}
						
					*/
					console.log( f.error( JSON.stringify(res) ) )
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res['%¤! _ '] ).to.be.exist
				})
			})
	  })

	  describe( f.header('legal field def with number as alias name'), function() {
			const code = "crud.readOne('test_table', {}, { fields: [ first_name, { 42: { sqrt: 4 }} ]} })"
			const sql = 'select first_name, sqrt(4) as 42 from test_table limit 1'
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql( sql ))
	    })
	    it( f.text('Should return object { error: message } '), function(){
				const param = { fields: [
					'first_name', 
					{ 42: { sqrt: 4 }}
				]} 
				return crud.readOne('test_table', {}, param).then(function(res) {
					console.log( f.error( JSON.stringify(res) ) )
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res['42'] ).to.be.exist
				})
			})
	  })

	  describe( f.header('legal field def with typical reserved words as alias name'), function() {
			const code = "crud.readOne('test_table', {}, { fields: [ first_name, { 'SELECT': { sqrt: 4 }} ]} })"
			const sql = 'select first_name, sqrt(4) as "SELECT" from test_table limit 1'
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql( sql ))
	    })
	    it( f.text('Should return object { error: message } '), function(){
				const param = { fields: [
					'first_name', 
					{ 'SELECT': { sqrt: 4 }}
				]} 
				return crud.readOne('test_table', {}, param).then(function(res) {
					console.log( f.error( JSON.stringify(res) ) )
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.SELECT ).to.be.exist
				})
			})
	  })

	  describe( f.header('legal field def, use an alias in unicode format'), function() {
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
					console.log( f.error( JSON.stringify(res) ) )
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.字段名称 ).to.be.exist
				})
			})
	  })

	})

}

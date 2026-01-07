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

	describe( f.section('find_in_set'), function() {

		// find_in_set char against comma separated string
		describe( f.header('find_in_set, char, comma separated list'), function() {
      let code = `crud.getOne('test_table', {}, { fields: [ { test: { find_in_set: ['B', 'A,B,C'] } }] })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select find_in_set("B", "A,B,C") as test' ) )
			})
			it( f.text('Should return 1 object with test == 2'), function() {
				const param = { 
					fields: [
						{ test: { find_in_set: ['B', 'A,B,C'] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(2)
				})
			})
		})

		// find_in_set number against comma separated string
		describe( f.header('find_in_set, number, comma separated list'), function() {
      let code = `crud.getOne('test_table', {}, { fields: [ { test: { find_in_set: [3, '1,2,3,4,5,6,7,8,9'] } }] })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select find_in_set(3, "1,2,3,4,5,6,7,8,") as test' ) )
			})
			it( f.text('Should return 1 object with test == 3'), function() {
				const param = { 
					fields: [
						{ test: { find_in_set: [3, '1,2,3,4,5,6,7,8,9'] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(3)
				})
			})
		})

		// find_in_set field against comma separated string 
		describe( f.header('find_in_set, field, comma separated list of numbers'), function() {
      let code = `crud.getOne('test_table', {}, { fields: [ { test: { find_in_set: [':id', '1,2,3,4,5,6,7,8,9'] } }] })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select find_in_set(id, "1,2,3,4,5) as test limit 1' ) )
			})
			it( f.text('Should return 1 object with test == 1'), function() {
				const param = { 
					fields: [
						{ test: { find_in_set: [':id', '1,2,3,4,5,6,7,8,9'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					console.log(res)
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(1)
				})
			})
		})

		// find_in_set field against comma separated string of strings
		describe( f.header('find_in_set, field, comma separated list'), function() {
      let code = `crud.getOne('test_table', {}, { fields: [ { test: { find_in_set: [':first_name', 'Joe,Elvira,Pia,Xi,Adam,Arthur,John'] } }] })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select find_in_set(first_name, "Joe,Elvira,Pia,Xi,Adam,Arthur,John") as test limit 1' ) )
			})
			it( f.text('Should return 1 object with test == 6'), function() {
				const param = { 
					fields: [
						//{ test: { find_in_set: [':first_name', ['Joe','Elvira','Pia','Xi','Adam','Arthur','John']] } }
						//{ test: { find_in_set: [':first_name', 'Joe,Elvira,Pia,Xi,Adam,Arthur,John'] } }
						{ test: { find_in_set: [':first_name', '"Joe","Elvira","Pia","Xi","Adam","Arthur","John"'] } }
					]
				}
				return crud.getOne('test_table', { id: 2 }, param).then(function(res) {
					console.log(res)
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(6)
				})
			})
		})

	})

}

/**
 * crudder test
 *
 * (c) 2024-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionJSON('json_value'), function() {

		// json_value value
		describe( f.header('json_value key value from object'), function() {
			before(function() {
				console.log( f.code("crud.getOne('json_table', { id: 1 }, { fields: [ { test: { json_value: [':json', 'qwerty'] } }] })") )
				console.log( f.sql('select json_value(json, "$.qwerty") where id = 1' ) )
			})
			it( f.text('Should return 1 object with test == "Test"'), function() {
				const param = {
					fields: [
						{ test: { json_value: [':json', 'qwerty'] } }
					]
				}
				return crud.getOne('json_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Test')
				})
			})
		})

		// json_value value
		describe( f.header('json_value key value from array'), function() {
			before(function() {
				console.log( f.code("crud.getOne('json_table', { id: 2 }, { fields: [ { test: { json_value: [':json', 'values.key2'] } }] })") )
				console.log( f.sql('select json_value(json, "$.qwerty") where id = 1' ) )
			})
			it( f.text('Should return 1 object with test == "Test"'), function() {
				const param = {
					fields: [
						{ test: { json_value: [':json', 'values'] } }
					]
				}
				return crud.getOne('json_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Test')
				})
			})
		})

/*
		// json_value value from array of objects
	  describe( f.header('json_value value from object'), function() {
			before(function() {
				console.log( f.code("crud.getOne('json_table', { id: 2 }, { fields: [ { test: { json_value: [':json', 'key2'] } }] })") )
				console.log( f.sql('select json_value(json, "$.qwerty") where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == "Test"'), function() {
				const param = {
					fields: [
						{ test: { json_value: [':json', 'key2'] } }
					]
				}
				return crud.getOne('json_table', { id: 2 }, param).then(function(res) {
					console.log(res)
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Test')
				})
			})
	  })
*/
	})


}

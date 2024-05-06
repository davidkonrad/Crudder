/**
 * crudder test
 *
 * (c) 2024-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionJSON('json_array'), function() {

		// json_extract value
	  describe( f.header('json_array'), function() {
			before(function() {
				console.log( f.code("crud.getOne('json_table', { id: 1 }, { fields: [ { test: { json_extract: [':json', 'qwerty'] } }] })") )
				console.log( f.sql('select json_extract(json, "$.qwerty") where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == \'["1", "2", "3"]\''), function() {
				const param = {
					fields: [
						{ test: { json_array: ['1', '2', '3'] } }
					]
				}
				return crud.getOne('json_table', { id: 1 }, param).then(function(res) {
					console.log(res)
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('["1", "2", "3"]')
				})
			})
	  })

	})


}

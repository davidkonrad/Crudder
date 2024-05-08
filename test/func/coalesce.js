/**
 * crudder test
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail dot com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.section('coalesce'), function() {

		// coalesce fixed array
	  describe( f.header('coalesce() fixed array'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [ { test: { coalesce: [null, null, 47] } }} )") )
				console.log( f.sql('select coalesce(null, null, 47) as test from from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == "47"'), function() {
				const param = { 
					fields: [
						{ test: { coalesce: [null, null, 47] }}
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('47')
				})
			})
	  })

		// coalesce field
	  describe( f.header('coalesce() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [ { test: { coalesce: [null, ':int_value', 47] } }} )") )
				console.log( f.sql('select coalesce(null, int_value, 47) as test from from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == "42"'), function() {
				const param = { 
					fields: [
						{ test: { coalesce: [null, ':int_value', 47] }}
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(42)
				})
			})
	  })

	})

}

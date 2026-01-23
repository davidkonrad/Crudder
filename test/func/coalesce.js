/**
 * Crudder test
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail dot com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionFunc('coalesce'), function() {

		// coalesce fixed array
		describe( f.header('coalesce() fixed array'), function() {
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

		// coalesce comma separated string
		describe( f.header('coalesce() comma separated string'), function() {
			it( f.text('Should return 1 object with test == "42"'), function() {
				const param = { 
					fields: [
						{ test: { coalesce: 'null,null,:int_value,47' }}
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

/**
 * crudder test
 *
 * (c) 2019- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionMath('sign'), function() {

		// sign() value
		describe( f.header('sign() value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { sign: 42.42 } }} )") )
				console.log( f.sql('select sign(42.42) as test from test_table limit 1' ) )
			})
			it( f.text('Should return 1 object with test == 1'), function() {
				const param = { 
					fields: [
						{ test: { sign: 42.42 } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(1)
				})
			})
		})

		// sign() illegal value
		describe( f.header('sign() illegal value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { sign: 'abc' } }} )") )
				console.log( f.sql('select sign("abc") as test from test_table limit 1' ) )
			})
			it( f.text('Should return 1 object with { error: msg }'), function() {
				const param = { 
					fields: [
						{ test: { sign: 'abc' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
		})

		// sign() field
		describe( f.header('sign() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { sign: ':float_value' } }} )") )
				console.log( f.sql('select sign(float_value) as test from test_table where id = 1' ) )
			})
			it( f.text('Should return 1 object with test == -1'), function() {
				const param = { 
					fields: [
						{ test: { sign: ':float_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( parseFloat(res.test) ).to.equal(-1)
				})
			})
		})

	})

}

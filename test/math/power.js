/**
 * crudder test
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionMath('power'), function() {

		// power() value, exponent
		describe( f.header('power() value, exponent'), function() {
			it( f.text('Should return 1 object with test == 27'), function() {
				const selectParams = { 
					fields: [
						'last_name', 
						{ test: { power: [3, 3] } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(27)
				})
			})
		})

		// power() field, exponent
		describe( f.header('power() field, exponent'), function() {
			it( f.text('Should return 1 object with test == 74088'), function() {
				const selectParams = { 
					fields: [
						{ test: { power: [':int_value', 3] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(74088)
				})
			})
		})

		// power() "field", no exponent
		describe( f.header('power() "field", no exponent'), function() {
			it( f.text('Should return 1 object with { error: msg }'), function() {
				const selectParams = { 
					fields: [
						{ test: { power: ':int_value' } }
					]
				}
				return crud.getOne('test_table', { id: 2 }, selectParams).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
		})

		// power() [field], no exponent
		describe( f.header('power() [field], no exponent'), function() {
			it( f.text('Should return 1 object with { error: msg }'), function() {
				const selectParams = { 
					fields: [
						{ test: { power: [':int_value'] } }
					]
				}
				return crud.getOne('test_table', { id: 2 }, selectParams).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
		})

		// power() null
		describe( f.header('power() null'), function() {
			it( f.text('Should return 1 object with { error: msg }'), function() {
				const selectParams = { 
					fields: [
						{ test: { power: null } }
					]
				}
				return crud.getOne('test_table', { id: 2 }, selectParams).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
		})

	})

}

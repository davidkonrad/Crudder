/**
 * Crudder test
 *
 * (c) 2019-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionString('char'), function() {

		// char() number
		describe( f.header('char() number'), function() {
			it( f.text('Should return 1 object with test == A'), function() {
				const param = { 
					fields: [
						{ test: { char: 65 } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('A') 
				})
			})
		})

		// char() array of numbers
		describe( f.header('char() array of numbers'), function() {
			it( f.text('Should return 1 object with test == "CRUDDER"'), function() {
				const param = { 
					fields: [
						{ test: { char: [67, 82, 85, 68, 68, 69, 82] } } 
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('CRUDDER') 
				})
			})
		})

		// char() field
		describe( f.header('char() field'), function() {
			it( f.text('Should return 1 object with test == *'), function() {
				const param = { 
					fields: [
						{ test: { char: ':int_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('*') 
				})
			})
		})

		// char() null
		describe( f.header('char() null'), function() {
			it( f.text('Should return 1 object with test == ""'), function() {
				const param = { 
					fields: [
						{ test: { char: null } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('') 
				})
			})
		})

	})

}

/**
 * crudder test
 *
 * (c) 2019-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionMath('truncate'), function() {

		// truncate() value, dec
		describe( f.header('truncate() value, decimal'), function() {
			it( f.text('Should return 1 object with test == 3.141'), function() {
				const param = { 
					fields: [
						{ test: { truncate: [3.141592653589793238413, 3] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseFloat(res.test) ).to.equal(3.141)
				})
			})
		})

		// truncate() null
		describe( f.header('truncate() null'), function() {
			it( f.text('Should return 1 object with { error: message }'), function() {
				const param = { 
					fields: [
						{ test: { truncate: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
		})

	})

}

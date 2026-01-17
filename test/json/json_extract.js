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

	describe( f.sectionJSON('json_extract'), function() {

		// json_extract, whereParams
		describe( f.header('json_extract, whereParams'), function() {
			it( f.text('Should return 1 object with test == "{"qwerty":"Test"}"'), function() {
				const whereParams = {
					where: [{ json_extract: [':json', 'qwerty' ], eq: 'Test' }]
				}
				const selectParams = {
					fields: { test: ':json' }
				}
				return crud.getOne('json_table', whereParams, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('{"qwerty":"Test"}')
				})
			})
		})

		// json_extract value
		describe( f.header('json_extract value from object'), function() {
			it( f.text('Should return 1 object with test == "Test"'), function() {
				const selectParams = {
					fields: [
						{ test: { json_extract: [':json', 'qwerty'] } }
					]
				}
				return crud.getOne('json_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Test')
				})
			})
		})

	})
}

/**
 * crudder test
 *
 * (c) 2026-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionBadInput('Missing or wrong table name'), function() {

		// no table name
		describe( f.header('No table name '), function() {
			it( f.text('Should return 12 rows'), function(){
				return crud.get({ id: 1 }).then(function(res) {
					console.log(res)
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(12)
				})
			})
		})

	})

}

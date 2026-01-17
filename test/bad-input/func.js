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

	describe( f.sectionBadInput('Bad function definitions'), function() {

		describe( f.header('use imaginary "echo()" func in field def'), function() {
			it( f.text('Should return { parseError: "Bad field definition ..." } '), function(){
				const param = { fields: [
					'first_name', 
					{ test: { echo: null } }
				]} 
				return crud.readOne('test_table', {}, param).then(function(res) {
					console.log(res)
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.parseError ).to.be.exist
				})
			})
		})

	})

}

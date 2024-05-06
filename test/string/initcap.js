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

	describe( f.sectionString('initcap'), function() {

		// initcap string
	  describe( f.header('initcap() string'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { initcap: 'the quick brown fox jumps over the lazy dog' } }] })") )
				console.log( f.sql('select initcap("the quick brown fox jumps over the lazy dog") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == "The Quick Brown Fox Jumps Over The Lazy Dog"'), function() {
				const param = { 
					fields: [
						{ test: { initcap: 'the quick brown fox jumps over the lazy dog' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('The Quick Brown Fox Jumps Over The Lazy Dog')
				})
			})
	  })

		// initcap field
	  describe( f.header('initcap() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('rel_table', { id: 4 }, { fields: [{ test: { initcap: ':text_value' } }] })") )
				console.log( f.sql('select initcap(text_value) as test from rel_table where id = 4' ) )
	    })
	    it( f.text('Should return 1 object with test == "#4, Answers To No One ..."'), function() {
				const param = { 
					fields: [
						{ test: { initcap: ':text_value' } }
					]
				}
				return crud.getOne('rel_table', { id: 4 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('#4, Answers To No One ...')
				})
			})
	  })


	})

}

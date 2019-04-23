/**
 * crudder test
 *
 * @copyright Copyright (c) 2019 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.section('reverse'), function() {

		// reverse() string
	  describe( f.header('reverse() string'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { reverse: 'abc' } }] })") )
				console.log( f.sql('select reverse("abc") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == cba'), function() {
				const param = { 
					fields: [
						{ test: { reverse: 'abc' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('cba')
				})
			})
	  })

		// reverse() field
	  describe( f.header('reverse() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { reverse: ':first_name' } }] })") )
				console.log( f.sql('select reverse(first_name) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == ruhtrA'), function() {
				const param = { 
					fields: [
						{ test: { reverse: ':first_name' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('ruhtrA')
				})
			})
	  })

		// reverse() null value
	  describe( f.header('reverse() null value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { reverse: null } }] })") )
				console.log( f.sql('select reverse(null) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == ""'), function() {
				const param = { 
					fields: [
						{ test: { reverse: null } }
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

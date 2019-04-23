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

	describe( f.section('floor'), function() {

		// floor() number
	  describe( f.header('floor() number'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { floor: 42.42 } }] })") )
				console.log( f.sql('select floor(42.42) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 42'), function() {
				const param = { 
					fields: [
						{ test: { floor: 42.42 } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('42')
				})
			})
	  })

		// floor() illegal string
	  describe( f.header('floor() illegal string'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { floor: 'abc' } }] })") )
				console.log( f.sql('select floor("abc") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 0'), function() {
				const param = { 
					fields: [
						{ test: { floor: 'abc' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('0')
				})
			})
	  })

		// floor() field
	  describe( f.header('floor() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { floor: ':float_value' } }] })") )
				console.log( f.sql('select floor(float_value) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == -43'), function() {
				const param = { 
					fields: [
						{ test: { floor: ':float_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('-43')
				})
			})
	  })

	})

}

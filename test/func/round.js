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

	describe( f.section('round'), function() {

		// round() value
	  describe( f.header('round() value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { round: 42.42 } }} )") )
				console.log( f.sql('select last_name, round(42.42) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 42'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { round: 42.42 } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					//SQLite insist on returning 42.0
					expect( parseInt(res.test) ).to.equal(42)
				})
			})
	  })

		// round() with prec
	  describe( f.header('round() with precision'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { round: [42.42424242, 3] } }} )") )
				console.log( f.sql('select last_name, round("42.42424242", "3") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 42.424'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { round: [42.42424242, 3] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('42.424')
				})
			})
	  })

		// round() a field with prec
	  describe( f.header('round() a field with precision'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { round: [':float_value', 1] } }} )") )
				console.log( f.sql('select round(float_value, 1) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == -42.4'), function() {
				const param = { 
					fields: [
						{ test: { round: [':float_value', 1] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('-42.4')
				})
			})
	  })

		// round() null value
	  describe( f.header('round() null'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { round: null }} ]})") )
				console.log( f.sql('select round(null) as test from test_table where id = 1' ) )
	    })
			//MySQL 		0
			//SQLite		0.0
	    it( f.text('Should return 1 object with test == 0'), function() {
				const param = { 
					fields: [
						{ test: { round: null } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(0)
				})
			})
	  })

		// round() string value
	  describe( f.header('round() string value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { round: 'abc' }} ]})") )
				console.log( f.sql('select round("abc") as test from test_table where id = 1' ) )
	    })
			//MySQL 		0
			//SQLite		0.0
	    it( f.text('Should return 1 object with test == 0'), function() {
				const param = { 
					fields: [
						{ test: { round: 'abc' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(0)
				})
			})
	  })


	})

}

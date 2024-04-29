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

	describe( f.section('rand'), function() {

		// rand() 
	  describe( f.header('rand()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { rand: null }} ]} )") )
				console.log( f.sql('select last_name, rand() as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test = float > 0'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { rand: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( Math.abs(res.test) ).to.be.at.least(0)
				})
			})
	  })

		// rand() with seed
	  describe( f.header('rand() with seed'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { rand: 0.5 } }] })") )
				console.log( f.sql('select last_name, rand(0.5) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test = float > 0'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { rand: 0.5 } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( Math.abs(res.test) ).to.be.at.least(0)
				})
			})
	  })

		// rand() alias random() with seed
	  describe( f.header('rand() alias random() with seed'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { random: 0.5 } }] })") )
				console.log( f.sql('select last_name, rand(0.5) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test = float > 0'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { random: 0.5 } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( Math.abs(res.test) ).to.be.at.least(0)
				})
			})
	  })

	})

}

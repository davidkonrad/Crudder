/**
 * crudder test
 *
 * (c) 2019-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionString('char'), function() {

		// char() number
	  describe( f.header('char() number'), function() {
			before(function() {
				console.log( f.code("crud.readOne('test_table', {}, { fields: [{ test: { char: 65 }} ]} )") )
				console.log( f.sql('select char(65) as test from test_table limit 1' ) )
	    })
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

		// char() list of numbers
	  describe( f.header('char() list of numbers'), function() {
			before(function() {
				console.log( f.code("crud.readOne('test_table', {}, { fields: [{ test: { char: [67, 82, 85, 68, 68, 69, 82] }} ]} )") )
				console.log( f.sql('select char(67, 82, 85, 68, 68, 69, 82) as test from test_table limit 1' ) )
	    })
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
			before(function() {
				console.log( f.code("crud.readOne('test_table', { id: 2 }, { fields: [{ test: { char: ':int_value' }} ]} )") )
				console.log( f.sql('select char(int_value) as test from test_table where id = 2' ) )
	    })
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
			before(function() {
				console.log( f.code("crud.readOne('test_table', { id: 1 }, { fields: [{ test: { char: null }} ]} )") )
				console.log( f.sql('select char(null) as test from test_table limit 1' ) )
	    })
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

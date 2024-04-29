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

	describe( f.section('instr'), function() {

		// instr() string, search
	  describe( f.header('instr() string, search'), function() {
			before(function() {
				console.log( f.code("crud.readOne('test_table', {}, { fields: [{ test: { instr: 'crudder', 'der'] } }] )") )
				console.log( f.sql('select instr("crudder", "CRUD") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 5'), function() {
				const param = { 
					fields: [
						{ test: { instr: ['crudder', 'der'] } }
					]
				}
				return crud.readOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(5)
				})
			})
	  })

		// instr() field, search
	  describe( f.header('instr() field, search'), function() {
			before(function() {
				console.log( f.code("crud.readOne('test_table', { id: 1 }, { fields: [{ test: { instr: ':first_name', 'ur'] } }] )") )
				console.log( f.sql('select instr(first_name, "ur") as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 4'), function() {
				const param = { 
					fields: [
						{ test: { instr: [':first_name', 'hur'] } }
					]
				}
				return crud.readOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(4)
				})
			})
	  })

		// instr() alias position(), field, search
	  describe( f.header('position() alias, field, search'), function() {
			before(function() {
				console.log( f.code("crud.readOne('test_table', { id: 1 }, { fields: [{ test: { position: ':first_name', 'hur'] } }] )") )
				console.log( f.sql('select position(first_name, "hur") as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 4'), function() {
				const param = { 
					fields: [
						{ test: { position: [':first_name', 'hur'] } }
					]
				}
				return crud.readOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(4)
				})
			})
	  })

	})

}

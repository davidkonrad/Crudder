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

	describe( f.sectionBasic('try test some SQL injection attempts'), function() {

		// drop table 
	  describe( f.header('drop table in where'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: '1; DROP TABLE test_table; --;' })" ) )
				return crud.getOne('test_table', { id: '1; DROP TABLE test_table; --;' }).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect(1).to.equal(1)
				})
	    })
	    it( f.text('Should return 1 row'), function() {
				console.log( f.code("crud.get('test_table', { id: 1 })" ) )
				return crud.get('test_table', { id: 1 }).then(function(res) {
						if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
				})
			})
	  })

		// drop table 
	  describe( f.header('drop table in where'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: ';DROP TABLE test_table;' })" ) )
				return crud.getOne('test_table', { id: ';DROP TABLE test_table;' }).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect(1).to.equal(1)
				})
	    })
	    it( f.text('Should return 1 row'), function() {
				console.log( f.code("crud.get('test_table', { id: 1 })" ) )
				return crud.get('test_table', { id: 1 }).then(function(res) {
						if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
				})
			})
	  })

		// drop table 
	  describe( f.header('drop table in where'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: '\'; DROP TABLE test_table; --;' })" ) )
				return crud.getOne('test_table', { id: '\'; DROP TABLE test_table; --;' }).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect(1).to.equal(1)
				})
	    })
	    it( f.text('Should return 1 row'), function() {
				console.log( f.code("crud.get('test_table', { id: 1 })" ) )
				return crud.get('test_table', { id: 1 }).then(function(res) {
						if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
				})
			})
	  })



	})

}

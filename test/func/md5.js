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

	describe( f.section('md5'), function() {

		// md5() string
	  describe( f.header('md5() string'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { md5: 'ABC' } }} )") )
				console.log( f.sql('select last_name, md5("ABC") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 902fbdd2b1df0c4f70b4a5d23525e932'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { md5: 'ABC' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('902fbdd2b1df0c4f70b4a5d23525e932')
				})
			})
	  })

		// md5() field
	  describe( f.header('md5() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: ['first_name', { test: { md5: ':last_name' } }} )") )
				console.log( f.sql('select first_name, md5(last_name) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 1e6b6bee897669371aace9d2c81fad3a'), function() {
				const param = { 
					fields: [
						'first_name', 
						{ test: { md5: ':last_name' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('1e6b6bee897669371aace9d2c81fad3a')
				})
			})
	  })


	})

}

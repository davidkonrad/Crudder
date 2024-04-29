/**
 * crudder test
 *
 * @copyright Copyright (c) 2019 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const moment = require('moment')
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.section('curdate'), function() {

		// curdate()
	  describe( f.header('curdate()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['first_name', { test: { curdate: null } }] )") )
				console.log( f.sql('select first_name, curdate() as test from test_table limit 1' ) )
	    })
			const today = moment().format('YYYY-MM-DD')
	    it( f.text('Should return 1 object with test == '+today), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { curdate: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal( today )
				})
			})
	  })

		// current_date() alias
	  describe( f.header('curdate() alias current_date()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { current_date: null } }] )") )
				console.log( f.sql('select first_name, curdate() as test from test_table limit 1' ) )
	    })
			const today = moment().format('YYYY-MM-DD')
	    it( f.text('Should return 1 object with test == '+today), function() {
				const param = { 
					fields: [
						{ test: { current_date: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal( today )
				})
			})
	  })

	})

}

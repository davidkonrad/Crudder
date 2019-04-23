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

	describe( f.section('dayname'), function() {

		// dayname()
	  describe( f.header('dayname()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { dayname: null } }] )") )
				console.log( f.sql('select dayname() as test from test_table limit 1' ) )
	    })
			const day = moment().format('dddd')
	    it( f.text('Should return 1 object with test == '+day), function() {
				const param = { 
					fields: [
						{ test: { dayname: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal(day)
				})
			})
	  })

		// dayname() field
	  describe( f.header('dayname() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { dayname: ':date_value' } }] )") )
				console.log( f.sql('select dayname(date_value) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == Saturday'), function() {
				const param = { 
					fields: [
						{ test: { dayname: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Saturday')
				})
			})
	  })

		// dayname() invalid date
	  describe( f.header('dayname() invalid date'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { dayname: 'abc' } }] )") )
				console.log( f.sql('select dayname("abc") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return res.error'), function() {
				const param = { 
					fields: [
						{ test: { dayname: 'abc' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					//all providers return null / 'null'
					if (res.test === null) res.test = res.test = 'null'
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('null')
				})
			})
	  })

	})

}

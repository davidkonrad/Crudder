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

	describe( f.section('year'), function() {

		// year()
	  describe( f.header('year()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { year: null } }] )") )
				console.log( f.sql('select year() as test from test_table limit 1' ) )
	    })
			const year = moment().format('Y')
	    it( f.text('Should return 1 object with test == '+year), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { year: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal(year)
				})
			})
	  })

		// year() value
	  describe( f.header('year() value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { year: '2019-10-04 22:23:00' } }] )") )
				console.log( f.sql('select year() as test from test_table limit 1' ) )
	    })
			const year = moment('2019-10-04 22:23:00').format('Y')
	    it( f.text('Should return 1 object with test == '+year), function() {
				const param = { 
					fields: [
						{ test: { year: '2019-10-04 22:23:00' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal(year)
				})
			})
	  })

		// year() field
	  describe( f.header('year() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { year: ':date_value' } }] )") )
				console.log( f.sql('select year(date_value) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 1942'), function() {
				const param = { 
					fields: [
						{ test: { year: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('1942')
				})
			})
	  })

		// year() illegal value
	  describe( f.header('year() illegal value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { year: 'abc' } }] )") )
				console.log( f.sql('select year("abc") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == null'), function() {
				const param = { 
					fields: [
						{ test: { year: 'abc' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					//mysql return null as the only one
					if (res && res.test === null && !res.error) res.error = 'something'
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
	  })

	})

}

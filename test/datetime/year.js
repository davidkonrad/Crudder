/**
 * crudder test
 *
 * (c) 2019- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const moment = require('moment')
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionDateTime('year'), function() {

		// year as whereParam
		describe( f.header('year, whereParam'), function() {
			const year = parseInt(moment().format('Y'))
			it( f.text('Should return 1 row with id == 1'), function() {
				const whereParams = { 
					where: [{ year: ':date_value', eq: 1942 }]
				}
				return crud.get('test_table', whereParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
					expect( res[0].id ).to.equal(1)
				})
			})
		})

		// year as selectParam
		describe( f.header('year()'), function() {
			const year = parseInt(moment().format('Y'))
			it( f.text('Should return 1 object with test == ' + year), function() {
				const selectParams = { 
					fields: [
						'first_name',
						{ test: { year: null } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(year)
				})
			})
		})

		// year() value
		describe( f.header('year() value'), function() {
			const year = parseInt(moment('2019-10-04 22:23:00').format('Y'))
			it( f.text('Should return 1 object with test == '+year), function() {
				const selectParams = { 
					fields: [
						{ test: { year: '2019-10-04 22:23:00' } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(year)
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
				const selectParams = { 
					fields: [
						{ test: { year: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(1942)
				})
			})
		})

		// year() illegal value
		describe( f.header('year() illegal value'), function() {
			it( f.text('Should return 1 object with test == null'), function() {
				const selectParams = { 
					fields: [
						{ test: { year: 'abc' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, selectParams).then(function(res) {
					//mysql return null as the only one
					if (res && res.test === null && !res.error) res.error = 'something'
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
		})

	})

}

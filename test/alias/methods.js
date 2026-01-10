/**
 * crudder test
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const moment = require('moment')
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionAlias('method aliases'), function() {

		// select
		describe( f.header('select (for get)'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['first_name', { test: { average: ':int_value' } }} )") )
				console.log( f.sql('select first_name, average(int_value) as test from test_table limit 1' ) )
			})
			it( f.text('Should return array with length == 2'), function() {
				const whereParams = { 
					first_name: { like: '%a%' },
					last_name: { like: '%d%' }
				}
				return crud.select('test_table', whereParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
		})


	})

}

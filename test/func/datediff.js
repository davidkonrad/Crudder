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

	describe( f.section('datediff'), function() {

		// datediff() date1, date2
	  describe( f.header('datediff() from, to'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { datediff: ['2017-01-01', '2016-12-24'] } }} )") )
				console.log( f.sql('select datediff("2017-01-01", "2016-12-24") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 8'), function() {
				const param = { 
					fields: [
						{ test: { datediff: ['2017-01-01', '2016-12-24'] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(8)
				})
			})
	  })

	})

}

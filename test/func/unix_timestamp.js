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

	describe( f.section('unix_timestamp'), function() {

		// unix_timestamp()
	  describe( f.header('unix_timestamp()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { unix_timestamp: null } }] )") )
				console.log( f.sql('select unix_timestamp() as test from test_table limit 1' ) )
	    })
			const today = moment().format('YYYY-MM-DD');
	    it( f.text('Should return 1 object with test == a timestamp'), function() {
				const param = { 
					fields: [
						{ test: { unix_timestamp: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					const ut = new Date(res.test * 1000)
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( moment(ut).format('YYYY-MM-DD') ).to.equal(today)
				})
			})
	  })

	})

}

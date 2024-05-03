/**
 * crudder test
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	const datediff = function(compare) {
		compare = new Date(compare).valueOf()
		const now = new Date().valueOf()
		return Math.round((compare - now) / (1000 * 60 * 60 * 24)) + 1
	}

	describe( f.sectionDateTime('use native functions as params'), function() {

		// datediff() on field on curdate()
	  describe( f.header('datediff, curdate() as param'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { datediff: [':date_value', 'curdate()'] } }} )") )
				console.log( f.sql('select datediff( date_value, curdate() ) as test from test_table where id = 1' ) )
	    })
			const diff = datediff('1942-12-12')
	    it( f.text('Should return 1 object with test == ' + diff), function() {
				const param = { 
					fields: [
						{ test: { datediff: [':date_value', 'curdate()'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(diff)
				})
			})
	  })

		// datediff() on field on now()
	  describe( f.header('datediff, now() as param'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { datediff: [':date_value', 'now()'] } }} )") )
				console.log( f.sql('select datediff( date_value, now() ) as test from test_table where id = 1' ) )
	    })
			const diff = datediff('1942-12-12')
	    it( f.text('Should return 1 object with test == ' + diff), function() {
				const param = { 
					fields: [
						{ test: { datediff: [':date_value', 'now()'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(diff)
				})
			})
	  })

	})

}

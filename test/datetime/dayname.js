/**
 * Crudder test
 *
 * (c) 2026 - David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const dt = require('../lib/dateTime')
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionDateTime('dayname'), function() {

		// dayname in wheresParams
		describe( f.header('dayname() in whereselectParamss'), function() {
			it( f.text('Should return 1 row with id == 1'), function() {
				const whereParams = { 
					where: [{ dayname: ':date_value', eq: 'Saturday' }]
				}
				return crud.get('test_table', whereParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
					expect( res[0].id ).to.equal(1)
				})
			})
		})

		// dayname()
		describe( f.header('dayname()'), function() {
			const day = dt.dayName() // moment().format('dddd')
			it( f.text('Should return 1 object with test == ' + day), function() {
				const selectParams = { 
					fields: [
						{ test: { dayname: null } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal(day)
				})
			})
		})

		// dayname() field
		describe( f.header('dayname() field'), function() {
			it( f.text('Should return 1 object with test == Saturday'), function() {
				const selectParams = { 
					fields: [
						{ test: { dayname: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Saturday')
				})
			})
		})

		// dayname() invalid date
		describe( f.header('dayname() invalid date'), function() {
			it( f.text('Should return res.error'), function() {
				const selectParams = { 
					fields: [
						{ test: { dayname: 'abc' } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					//all providers return null / 'null'
					if (res.test === null) res.test = res.test = 'null'
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('null')
				})
			})
		})

	})

}

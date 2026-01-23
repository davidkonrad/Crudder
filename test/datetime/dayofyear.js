/**
 * Crudder test
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const dt = require('../lib/dateTime')
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionDateTime('dayofyear'), function() {

		// dayofyear()
		describe( f.header('dayofyear()'), function() {
			const day = dt.dayOfYear()
			it( f.text('Should return 1 object with test == ' + day), function() {
				const param = { 
					fields: [
						{ test: { dayofyear: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal( parseInt(day) )
				})
			})
		})

		// dayofyear() value
		describe( f.header('dayofyear() value'), function() {
			const day = dt.dayOfYear('2019-10-04 22:23:00')
			it( f.text('Should return 1 object with test == ' + day), function() {
				const param = { 
					fields: [
						{ test: { dayofyear: '2019-10-04 22:23:00' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(day)
				})
			})
		})

		// dayofyear() field
		describe( f.header('dayofyear() field'), function() {
			const day = dt.dayOfYear('1942-12-12')
			it( f.text('Should return 1 object with test == ' + day), function() {
				const param = { 
					fields: [
						{ test: { dayofyear: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(day)
				})
			})
		})

		// dayofyear() invalid date
		describe( f.header('dayofyear() invalid date'), function() {
			it( f.text('Should return res.error'), function() {
				const param = { 
					fields: [
						{ test: { dayofyear: 'abc' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					//mysql return null as the only one
					if (res && res.test === null && !res.error) res.error = 'something'
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
		})

	})

}

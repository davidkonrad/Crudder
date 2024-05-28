/**
 * crudder test
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionDateTime('second'), function() {

		// second()
		describe( f.header('second()'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { second: null } }] )") )
				console.log( f.sql('select second() as test from test_table limit 1' ) )
			})
			const second = new Date().getSeconds()
			it( f.text('Should return 1 object with test == ' + second), function() {
				const param = { 
					fields: [
						'first_name',
						{ test: { second: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.satisfy(function(value) {
						return [second, second + 1, second + 2].indexOf(value) > -1 //secs can increase by 2 during the test
					})
				})
			})
		})

		// second() value
		describe( f.header('second() value'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { second: '2019-10-04 22:23:42' } }] )") )
				console.log( f.sql('select second("2019-10-04 22:23:42") as test from test_table limit 1' ) )
			})
			it( f.text('Should return 1 object with test == 42'), function() {
				const param = { 
					fields: [
						{ test: { second: '2019-10-04 22:23:42' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(42)
				})
			})
		})

		// second() field
		describe( f.header('second() field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { second: ':date_value' } }] )") )
				console.log( f.sql('select second(date_value) as test from test_table limit 1' ) )
			})
			it( f.text('Should return 1 object with test == 42'), function() {
				const param = { 
					fields: [
						{ test: { second: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(42)
				})
			})
		})

	})

}

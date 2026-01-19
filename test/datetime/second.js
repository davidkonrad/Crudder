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

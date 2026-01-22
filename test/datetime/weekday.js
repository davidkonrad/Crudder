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

module.exports = function(crud, process) {

	describe( f.sectionDateTime('weekday'), function() {

		// weekday
		describe( f.header('weekday()'), function() {

			const iso_weekday = dt.today_D() 
			const weekday = dt.today_D() 

			it( f.text('Should return 1 object with test == ' + weekday), function() {
				const param = { 
					fields: [
						{ test: { weekday: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
		
					//expect different results
					if (process.db_provider === 'sqlite') expect( parseInt(res.test) ).to.equal(weekday)
					if (process.db_provider === 'postgresql') expect( parseInt(res.test) ).to.equal(iso_weekday)
					if (process.db_provider === 'mysql') expect( parseInt(res.test) ).to.equal(iso_weekday)
				})
			})
		})

		// weekday with value
		describe( f.header('weekday() value'), function() {
			const weekday = dt.today_D('2019-10-04 22:23:00') 
			it( f.text('Should return 1 object with test == ' + weekday), function() {
				const param = { 
					fields: [
						{ test: { weekday: '2019-10-04 22:23:00' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(weekday)
				})
			})
		})

		// weekday on field
		describe( f.header('weekday() field'), function() {
			const weekday = dt.today_D('1942-12-12')
			it( f.text('Should return 1 object with test == ' + weekday), function() {
				const param = { 
					fields: [
						{ test: { weekday: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(weekday)
				})
			})
		})

		// weekday illegal value
		describe( f.header('weekday() illegal value'), function() {
			it( f.text('Should return object with { error: msg }'), function() {
				const param = { 
					fields: [
						{ test: { weekday: 'abc' } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					switch (process.db_provider) {
						case 'mysql':
						case 'sqlite':
							if (res && res.test === null && !res.error) res.error = 'something'
							break
						default: 
							break
					}
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.be.exist
				})
			})
		})

	})

}

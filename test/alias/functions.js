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

	describe( f.sectionAlias('function aliases'), function() {

		// average
		describe( f.header('average (for avg)'), function() {
			it( f.text('Should return 1 object with test > 53.3 and < 53.4'), function() {
				const selectParams = { 
					fields: [
						'first_name',
						{ test: { average: ':int_value' } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseFloat(res.test) ).to.be.closeTo(53.3, 53.4)
				})
			})
		})

		// ceil
		describe( f.header('ceil (for ceiling)'), function() {
			it( f.text('Should return 1 object with test == -42'), function() {
				const selectParams = { 
					fields: [
						{ test: { ceil: ':float_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(-42)
				})
			})
		})

		// character_length
		describe( f.header('character_length (for char_length)'), function() {
			it( f.text('Should return 1 object with test == 4'), function() {
				const selectParams = { 
					fields: [
						{ test: { character_length: ':last_name' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(4)
				})
			})
		})

		// current_date
		describe( f.header('current_date (for curdate)'), function() {
			const today = dt.today_YYYY_MM_DD()
			it( f.text('Should return 1 object with test == '+today), function() {
				const selectParams = { 
					fields: [
						{ test: { current_date: null } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal( today )
				})
			})
		})

		// current_time
		describe( f.header('current_time (for curtime)'), function() {
			const curTime = dt.curTime_HH_mm_ss()
			it( f.text('Should return 1 object with test == ' + curTime ), function() {
				const selectParams = { 
					fields: [
						{ test: { current_time: null } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					const t = res.test.split(':')
					const ct = curTime.split(':')
					const ms = parseInt(ct[2])
					console.log(t, ct)
					expect( t[0] ).to.equal( ct[0] )
					expect( t[1] ).to.equal( ct[1] )
					//accept 10 ms delay
					expect( parseInt(t[2]) ).to.be.within(ms, ms + 10)
				})
			})
		})

		// current_timestamp
		describe( f.header('current_timestamp (for now)'), function() {
			it( f.text('Should return 1 object with test == a timestamp'), function() {
				const selectParams = { 
					fields: [
						{ test: { current_timestamp: null } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( Date.parse(res.test) ).to.be.above(0)
				})
			})
		})

		// day_name
		describe( f.header('day_name (for dayname)'), function() {
			const day = dt.dayName() 
			it( f.text('Should return 1 object with test == ' + day), function() {
				const selectParams = { 
					fields: [
						{ test: { day_name: null } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal(day)
				})
			})
		})

		// extract
		describe( f.header('extract (for datediff)'), function() {
			it( f.text('Should return 1 object with test == 0'), function() {
				const selectParams = { 
					fields: [
						{ test: { extract: [':date_value', '1942-12-12'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(0)
				})
			})
		})

		// lcase
		describe( f.header('lcase (for lower)'), function() {
			it( f.text('Should return 1 object with test == dent'), function() {
				const selectParams = { 
					fields: [
						{ test: { lcase: ':last_name' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('dent')
				})
			})
		})

		// mid
		describe( f.header('mid (for substr)'), function() {
			it( f.text('Should return 1 object with test == Art'), function() {
				const selectParams = { 
					fields: [
						{ test: { mid: [':first_name', 1, 3] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Art')
				})
			})
		})

		// month_name
		describe( f.header('month_name (for monthname)'), function() {
			const month_name = dt.monthName('1942-12-12')
			it( f.text('Should return 1 object test == ' + month_name), function() {
				const selectParams = { 
					fields: [
						{ test: { month_name: ':date_value' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal(month_name)
				})
			})
		})

		// position
		describe( f.header('position (for instr)'), function() {
			it( f.text('Should return 1 object with test == 4'), function() {
				const selectParams = { 
					fields: [
						{ test: { position: [':first_name', 'hur'] } }
					]
				}
				return crud.readOne('test_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(4)
				})
			})
		})

		// char_index
		describe( f.header('char_index (for instr)'), function() {
			it( f.text('Should return 1 object with test == 4'), function() {
				const selectParams = { 
					fields: [
						{ test: { char_index: [':first_name', 'hur'] } }
					]
				}
				return crud.readOne('test_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(4)
				})
			})
		})

		// random
		describe( f.header('random (for rand)'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { test: { random: 0.5 } }] })") )
				console.log( f.sql('select last_name, random(0.5) as test from test_table limit 1' ) )
			})
			it( f.text('Should return 1 object with test == float > 0'), function() {
				const selectParams = { 
					fields: [
						'last_name', 
						{ test: { random: 0.5 } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( Math.abs(res.test) ).to.be.at.least(0)
				})
			})
		})

		// string_agg
		describe( f.header('string_agg (for group_concat)'), function() {
			it( f.text('Should return 1 object with test == "1,2,3"'), function() {
				const selectParams = {
					fields: [
						{ test: { string_agg: ':id' }}
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('1,2,3')
				})
			})
		})

		// substring
		describe( f.header('substring (for substr)'), function() {
			it( f.text('Should return 1 object with test == Art'), function() {
				const selectParams = { 
					fields: [
						{ test: { substring: [':first_name', 1, 3] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Art')
				})
			})
		})

		// trunc
		describe( f.header('trunc (for truncate)'), function() {
			it( f.text('Should return 1 object with test == 1.2'), function() {
				const selectParams = { 
					fields: [
						{ test: { trunc: [1.23456789, 1] } }
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseFloat(res.test) ).to.equal(1.2)
				})
			})
		})

		// ucase
		describe( f.header('ucase (for upper)'), function() {
			it( f.text('Should return 1 object with test == DENT'), function() {
				const param = { 
					fields: [
						{ test: { ucase: ':last_name' } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('DENT')
				})
			})
		})

	})

}

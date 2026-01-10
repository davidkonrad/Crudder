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

	describe( f.sectionBasic('having tests'), function() {

// having on field equal string
		describe( f.header('having on field not null'), function() {

			const code = `crud.getOne('test_table', { }, {
   fields: [ 'date_value', { test: { sum: ':int_value' } } ],
   groupBy: 'int_value', //{ field: 'int_value' },
   having: { date_value: { not: null }}
}`

			before(function() {
				console.log( f.code(code) )
				console.log( f.sql('select * from test_table order by int_value' ) )
			})
			it( f.text('Should return 3 rows with first row having int_value == 13'), function(){
				const selectParams = { 
					fields: [
							'date_value', 
						{ test: { sum: ':int_value' } }
					],
				  groupBy: 'int_value', //{ field: 'int_value' },
					having: { date_value: { not: null }, int_value: { gt: 15 }}
				}
				return crud.getOne('test_table', {}, selectParams ).then(function(res) {
					console.log(res)
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(42)
				})
			})
		})

// having on field equal string
		describe( f.header('having on field not null'), function() {

			const code = `crud.getOne('test_table', { }, {
   fields: [ 'date_value', { test: { sum: ':int_value' } } ],
   groupBy: 'int_value', //{ field: 'int_value' },
   having: { date_value: { not: null }}
}`

			before(function() {
				console.log( f.code(code) )
				console.log( f.sql('select * from test_table order by int_value' ) )
			})
			it( f.text('Should return 3 rows with first row having int_value == 13'), function(){
				const selectParams = { 
					fields: [
							'int_value', 
						{ test: { sum: ':int_value' } }
					],
				  groupBy: 'int_value',
					having: { int_value: { lt: 15 }}
				}
				return crud.getOne('test_table', {}, selectParams ).then(function(res) {
					console.log(res)
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(13)
				})
			})
		})

	})

}


/**
 * crudder test
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionStructures('having tests'), function() {

// having on field same as groupBy with condition
		describe( f.header('having, condition on same field as groupBy'), function() {
			it( f.text('Should return 2 rows with first row having int_value == 42'), function(){
				const selectParams = { 
					fields: [
							'int_value', 
						{ test: { sum: ':int_value' } }
					],
				  groupBy: 'int_value',
					having: { int_value: { gt: 15 }}
				}
				return crud.getOne('test_table', {}, selectParams ).then(function(res) {
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(42)
				})
			})
		})

// having on different field than groupBy
		describe( f.header('having, condition on other field than groupBy'), function() {
			it( f.text('Should return 2 rows with first row having test == 13'), function(){
				const selectParams = { 
					fields: [
							'float_value', 
							'date_value', 
						{ test: { sum: ':int_value' } }
					],
				  groupBy: 'int_value', 
					having: { float_value: { gt: 3 }}
				}
				return crud.getOne('test_table', {}, selectParams ).then(function(res) {
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
						console.log(res)
					/*
						this crashes in postgresql with error
							column "test_table.float_value" must appear in the GROUP BY clause or be used in an aggregate function
					*/

					expect( parseInt(res.test) ).to.equal(13)


				})
			})
		})

// having on different field than multiple groupBy
		describe( f.header('having, condition on other field than multiple groupBy'), function() {
			it( f.text('Should return 2 rows with first row having test == 13'), function(){
				const selectParams = { 
					fields: [
							'float_value', 
							'date_value', 
						{ test: { sum: ':int_value' } }
					],
				  groupBy: ['int_value', 'float_value', 'date_value'], 
					having: { float_value: { gt: 3 }}
				}
				return crud.getOne('test_table', {}, selectParams ).then(function(res) {
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(13)
				})
			})
		})

	})

}


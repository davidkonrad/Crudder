/**
 * crudder test
 *
 * @copyright Copyright (c) 2020-  D.Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')
const p = require('../lib/prep')

const tests = [{
	type: 'get',
	header: 'group by on { field: }',
	code: "crud.get('test_table', {}, { groupBy: { field: 'date_value' }, { 'date_value', sum_int_value: { sum: ':int_value'} } )",
	sql: 'select date_value, sum(int_value) from test_table group by date_value',
	text: 'Should return 2 rows',
	table: 'test_table',
	params: {},
	selectParams: { groupBy: { field: 'date_value' }, fields: ['date_value', { sum_int_value: { sum: ':int_value' }} ] },
	prop: 'length',
	equal: 2
}]

module.exports = function(crud) {

	describe( f.sectionBasic('group by tests'), () => {
		tests.forEach( test => {
			p(test, crud, process)
		})
	})

}


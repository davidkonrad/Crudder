/**
 * crudder test
 *
 * @copyright Copyright (c) 2019-  D.Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')
const p = require('../lib/prep')


module.exports = function(crud, process) {

const x = {
	title: 'TEST',
	header: 'HEADER',
	code: 'qwerty',
	sql: 'fff',
	text: 'sadfsdfsdfsdf',
	table: 'test_table',
	params: undefined,
	selectParams: undefined,
	prop: 'length',
	equal: 3
}
p('get', x, crud, process)



	describe( f.section('date_format'), function() {

//date_format() string
	  describe( f.header('date_format() string'), function() {
			const day_month_year_syntax = {
				mysql : '%Y/%m/%d',
				postgresql: 'FMYYYY/FMmm/dd',
				sqlite: '%Y/%m/%d'
			}
			const day_month_year = day_month_year_syntax[process.db_provider] || day_month_year_syntax.sqlite
      let code = `crud.getOne('test_table', {},
     fields: [
       'last_name', 
       { test: { date_format: ['2019-10-04 22:23:00', '${day_month_year}'] } }
     ]
   })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select last_name, date_format("2019-10-04 22:23:00", "'+day_month_year+'") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 2019/10/04'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { date_format: ['2019-10-04 22:23:00', day_month_year_syntax[process.db_provider]] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('2019/10/04')
				})
			})
	  })

//date_format() field
	  describe( f.header('date_format() field'), function() {
			const month_day_year_syntax = {
				mysql : '%d %c %Y',
				postgresql: 'mm dd YYYY',
				sqlite: '%m %d %Y'
			}
			const month_day_year = month_day_year_syntax[process.db_provider] || month_day_year_syntax.sqlite
			//code
      let code = `crud.getOne('test_table', { id: 1 }, { 
     fields: [
       'last_name', 
       { test: { date_format: [':date_value', '${month_day_year}'] } }
     ]
   })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql("select last_name, date_format(date_value, '"+month_day_year+"') as test from test_table where id = 1" ) )
	    })
	    it( f.text('Should return 1 object with test == 12 12 1942'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { date_format: [':date_value', month_day_year_syntax[process.db_provider]] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('12 12 1942')
				})
			})
	  })

	})

}

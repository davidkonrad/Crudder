/**
 * crudder test
 *
 * @copyright Copyright (c) 2019 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionExpr('between'), function() {

		// between and 
	  describe( f.header('between and'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { float_value: { between: [-100, 0] } })") )
				console.log( f.sql('select * from test_table where float_value between -100 and 0' ) )
	    })
	    it( f.text('Should return 1 row'), function() {
				const param = { 
					float_value: { between: [-100, 0] }
				}
				return crud.get('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
				})
			})
	  })

		// between and (bad reverse)
	  describe( f.header('between and (bad reverse)'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { float_value: { between: [0, -100] } })") )
				console.log( f.sql('select * from test_table where float_value between 0 and -100' ) )
	    })
	    it( f.text('Should return 0 rows'), function() {
				const param = { 
					float_value: { between: [0, -100] }
				}
				return crud.get('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(0)
				})
			})
	  })

		// between in where clause
	  describe( f.header('between in where clause'), function() {
			before(function() {
				console.log( f.code("crud.get('test_table', { where: [ { year: ':date_value', between: [1941, 1943] } ]})") )
				console.log( f.sql('select * from test_table where year(date_value) between 1941 and 1943' ) )
	    })
	    it( f.text('Should return 1 row'), function() {
				const param = { 
					where: [
						{ year: ':date_value', between: [1941, 1943] }
					]
				}
				return crud.get('test_table', param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
				})
			})
	  })

	})

}

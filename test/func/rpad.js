/**
 * crudder test
 *
 * @copyright Copyright (c) 2019- D.Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.section('rpad'), function() {

		// rpad() field
	  describe( f.header('rpad() field'), function() {
			//code
      let code = `crud.getOne('test_table', { id: 1 }, {
     fields: [
       'first_name', 
       { test: { rpad: [':last_name', 10, '.'] } }
     ]
   })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select first_name, rpad(last_name, 10, ".") as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == Dent......'), function() {
				const param = { 
					fields: [
						'first_name', 
						{ test: { rpad: [':last_name', 10, '.'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Dent......')
				})
			})
	  })

	})

}

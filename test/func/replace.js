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

	describe( f.section('replace'), function() {

		// replace() string
	  describe( f.header('replace() string'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['last_name', { replace: ['replace', 'replace', 'done']} ]} )") )
				console.log( f.sql('select last_name, replace("replace", "replace", "done") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == done'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { replace: ['replace', 'replace', 'done'] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('done')
				})
			})
	  })

		// replace() on field
	  describe( f.header('replace() on field'), function() {
			//code
      let code = `crud.getOne('test_table', { id: 1 }, {
     fields: [
       'last_name', 
       { test: { replace: [':first_name', 'Arthur', '𝐀𝐫𝐭𝐡𝐮𝐫'] }} 
     ]
   })`
			before(function() {
				//console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { replace: [':first_name', 'Arthur', '𝐀𝐫𝐭𝐡𝐮𝐫'}] } ]} )") )
				console.log( f.code( code ))
				console.log( f.sql('select last_name, replace(last_name, "Arthur", "𝐀𝐫𝐭𝐡𝐮𝐫") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 𝐀𝐫𝐭𝐡𝐮𝐫'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { replace: [':first_name', 'Arthur', '𝐀𝐫𝐭𝐡𝐮𝐫'] }} 
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('𝐀𝐫𝐭𝐡𝐮𝐫')
				})
			})
	  })


	})

}

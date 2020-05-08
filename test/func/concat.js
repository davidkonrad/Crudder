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

module.exports = function(crud) {

	describe( f.section('concat'), function() {

		// concat() strings
	  describe( f.header('concat() strings'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['LastName', { test: { concat : ['a', 'b', 'c'] }}] })") )
				console.log( f.sql('select last_name, concat("a", "b", "c") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == abc'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { concat: ['a', 'b', 'c' ] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('abc')
				})
			})
	  })

		// concat() field and string
	  describe( f.header('concat() field and string'), function() {
			//code
      let code = `crud.getOne('test_table', { id: 1 }, {
     fields: [
       'last_name', 
       { test: { concat: ['Mr. ', ':first_name'] } }
     ]
   })`

			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select last_name, concat("Mr. ", first_name) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == Mr. Arthur'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { concat: ['Mr. ', ':first_name'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Mr. Arthur')
				})
			})
	  })

		// concat() illegal field and string
	  describe( f.header('concat() illegal field and string'), function() {
			//code
      let code = `crud.getOne('test_table', { id: 1 }, { 
     fields: [
       'last_name', 
       { test: { concat: ['Mr. ', ':illegal_field'] } }
     ]
   })`

			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select last_name, concat("Mr. ", illegal_field) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with { error: msg }'), function() {
				const param = { 
					fields: [
            'last_name', 
            { test: { concat: ['Mr. ', ':illegal_field'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed) console.log( f.error( JSON.stringify(res) ) )
					expect( res.error ).to.exist
				})
			})
	  })

		// concat() multiple fields and strings
	  describe( f.header('concat() multiple fields and strings'), function() {
			//code
	 		const code = `crud.readOne('test_table', { id: 1 }, { fields: [
     { test: { concat: ['Mr. ', ':first_name', ' ', ':last_name', ' is ', 'a', ' ', 'hitchhiker'] } }
   ]}`
			const sql = `select	
           concat("Mr. ", first_name, " ", last_name, " is ", "a", " ", "hitchiker") as test 
         from 
           test_table 
         where 
           id = 1`
	
			before(function() {
				console.log( f.code( code))
				console.log( f.sql( sql ))
	    })
	    it( f.text('Should return 1 object with test == Mr. Arthur Dent is a hitchhiker'), function() {
				const param = { 
					fields: [
						{ test: { concat: ['Mr. ', ':first_name', ' ', ':last_name', ' is ', 'a', ' ', 'hitchhiker'] } }
					]
				}
				return crud.readOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Mr. Arthur Dent is a hitchhiker')
				})
			})
	  })


	})

}

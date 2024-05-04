/**
 * crudder test
 *
 * (c) 2024-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/


const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionString('substr'), function() {

		// substr() string
	  describe( f.header('substr() string'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: ['first_name', { test: { substr: ['abcdefghi', 1, 5] }})") )
				console.log( f.sql('select first_name, substr("abcbdefghi", 1, 5) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == abcde'), function() {
				const param = { 
					fields: [
						'first_name', 
						{ test: { substr: ['abcdefghi', 1, 5] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('abcde')
				})
			})
	  })

		// substr() field
	  describe( f.header('substr() field'), function() {
      let code = `crud.getOne('test_table', { id: 1 }, { 
     fields: ['last_name', { test: { substr: [':first_name', 2, 4] }}
   })`

			before(function() {
				//console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: ['last_name', { test: { substr: [':first_name', 2, 4] }})") )
				console.log( f.code( code ))
				console.log( f.sql('select last_name, substr(first_name, 2, 4) as test from test_table where id = 1 limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == Art'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { substr: [':first_name', 2, 4] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('rthu')
				})
			})
	  })

		// substr() field 1 param
	  describe( f.header('substr() field 1 param'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: ['last_name', { test: { substr: [':first_name', 2] }})") )
				console.log( f.sql('select last_name, substr(first_name, 2) as test from test_table where id = 1 limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == Art'), function() {
				const param = { 
					fields: [
						'last_name', 
						{ test: { substr: [':first_name', 2] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('rthur')
				})
			})
	  })

		// substr() alias substring() on field
	  describe( f.header('substr() alias substring() on field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { substring: [':first_name', 1, 3] }})") )
				console.log( f.sql('select last_name, substr(first_name, 1, 3) as test from test_table where id = 1 limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == Art'), function() {
				const param = { 
					fields: [
						{ test: { substring: [':first_name', 1, 3] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Art')
				})
			})
	  })

		// substr() alias mid on field
	  describe( f.header('substr() alias mid() on field'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { mid: [':first_name', 1, 3] }})") )
				console.log( f.sql('select last_name, mid(first_name, 1, 3) as test from test_table where id = 1 limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == Art'), function() {
				const param = { 
					fields: [
						{ test: { mid: [':first_name', 1, 3] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('Art')
				})
			})
	  })

		// substr() in where clause
	  describe( f.header('substr() in where clause'), function() {
      let code = `crud.getOne('test_table', 
     { where: [{ substr: [':first_name', 1, 2], not: 'Jo' }] },
     { fields: 'first_name, last_name' }
   })`

			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select first_name, last_name from test_table where substr(first_name) <> "Jo"' ) )
	    })
	    it( f.text('Should return 2 rows'), function() {
				const selectParams = { fields: 'first_name, last_name' }
				const params = {
					where: [
						{ substr: [':first_name', 1, 2], not: 'Jo' }
					]
				}
				return crud.get('test_table', params, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(2)
				})
			})
	  })

	})

}

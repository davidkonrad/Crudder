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

module.exports = function(crud) {

	describe( f.sectionBasic('update tests'), function() {

// update with missing id
	  describe( f.header('update() with missing id or where clause'), function() {
			before(function() {
				console.log( f.code("crud.update('test_table', { int_value: 100, last_name: 'Konrad' } )" ))
				console.log( f.sql('update test_table set int_value = 100, last_name = "konrad"' ))
	    })
	    it( f.text('Should return { failed : "updateError", message: ... }'), () => {
				return crud.update('test_table', { int_value: 100, last_name: 'Konrad' } ).then( res=> {
					if (res && res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.failed ).to.be.exist
				})
			})
	  })

// update using SQL function
	  describe( f.header('update() using SQL function'), function() {
			before(function() {
				console.log( f.code("crud.update('test_table', { int_value: { power: [':int_value', 2] }, where : [ { last_name: 'Konrad' }] )" ))
				console.log( f.sql('update test_table set int_value = 100, last_name = "konrad"' ))
	    })
	    it( f.text('Should return { failed : "updateError", message: ... }'), () => {
				return crud.update('test_table', { int_value: { power: [':int_value', 2] }, where : [ { last_name: 'Dent' }] }).then( res=> {
					//console.log(res)
					if (res && res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.recordsUpdated ).to.equal(1)
				})
			})
	  })

// update using where clause
	  describe( f.header('update() using where clause'), function() {
			before(function() {
				console.log( f.code("crud.update('test_table', { int_value: 100, where: [{ first_name : 'John' }] } )" ) )
				console.log( f.sql('update test_table set int_value = 100 where first_name = "John"' ) )
	    })
	    it( f.text('Should return 1 object containing the updated value'), async() => {
				await crud.update('test_table', { int_value: 100, where: [{ first_name : 'John' }] } )
				return crud.getOne('test_table', { first_name : 'John' }).then(res =>  {
					//console.log(res)
					crud.update('test_table', { int_value: 13, where: [{ first_name : 'John' }] } ) //restore
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( res.int_value ).to.equal(100)
				})
			})
	  })

/*
// update using where clause
	  describe( f.header('update() using where clause'), function() {
			before(function() {
				console.log( f.code("crud.update('test_table', { int_value: 100, where: [{ first_name : 'John' }] } )" ) )
				console.log( f.sql('update test_table set int_value = 100 where first_name = "John"' ) )
	    })
	    it( f.text('Should return 1 object containing the updated value'), async() => {
				await crud.update('test_table', { int_value: 100, where: [{ first_name : 'John' }] } )
				return crud.getOne('test_table', { first_name : 'John' }).then(res =>  {
					crud.update('test_table', { int_value: 13, where: [{ first_name : 'John' }] } ) //restore
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( res.int_value ).to.equal('100')
				})
			})
	  })
*/

	})

}


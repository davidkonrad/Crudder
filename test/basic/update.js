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

// update with no id and no whare clause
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

// update using multiple SQL functions
/*
	  describe( f.header('update() using multiple SQL functions'), function() {
			before(function() {
				console.log( f.code("crud.update('test_table', { float_value: { power: [':float_value', 2] }, where : [ { last_name: 'Dent' }] )" ))
				console.log( f.sql('update test_table set float_value = power(float_value, 2) where last_name = "Dent"' ))
	    })
	    it( f.text('Should return { recordsupdated: 1 }'), async() => {
				//insert temporary record
				await crud.insert('test_table', { first_name: 'Crudder', last_name: 'test' })
				//update, the last inserted record should have id #5
				const params = { 
					id: 5, 
					float_value: { rand: 42 },
					date_value: { curdate: null },
					first_name: { reverse: 'qwerty' },
					last_name: { concat: ['foo', ' ', 'bar', 'baz'] }
				}
				await crud.update('test_table', params).then(function(res) { console.log(res) })
				return crud.getOne('test_table', { id: 5 }).then( res=> {
					if (res && res.error) console.log( f.error( JSON.stringify(res) ) )
					const ok = res && res.first_name && res.first_name === 'ytrewq' && res.last_name !== '' && res.float_value !== '' && res.date_value !== '' ? true : false
					//cleanup
					crud.delete('test_table', { id: 5 })
					expect( ok ).to.equal(true)
				})
			})
	  })
*/

	})

}


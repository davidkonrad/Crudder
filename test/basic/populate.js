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

	describe( f.sectionBasic('populate test data'), function() {

//insert #1
	  describe( f.header('create() #1'), function() {
			let code = `crud.insert('test_table', { 
     first_name: 'Arthur', 
     last_name: 'Dent', 
     date_value: '1942-12-12' 
   })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('insert into test_table (first_name, last_name, date_value) values("Arthur", "Dent", "1942-12-12")' ) )
	    })
	    it( f.text('Should return 1 object with insertRecord == 1'), function(){
				return crud.create('test_table', { first_name: 'Arthur', last_name: 'Dent', date_value: '1942-12-12' } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.insertRecord ).to.equal('1')
				})
			})
	  })

//insert #2
	  describe( f.header('create() #2'), function() {
      let code = `crud.insert('test_table', { 
     first_name: 'John', 
     last_name: 'Doe', 
     int_value: 13, 
     float_value: 3.14 
   })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('insert into test_table (first_name,last_name,int_value,float_value) values("John", "Doe", 13, 3.14)' ) )
	    })
	    it( f.text('Should return 1 object with insertRecord == 2'), function(){
				return crud.create('test_table', { first_name: 'John', last_name: 'Doe', int_value: 13, float_value: 3.14 } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.insertRecord ).to.equal('2')
				})
			})
	  })

//insert #3
	  describe( f.header('create() #3'), function() {
      let code = `crud.insert('test_table', { 
     first_name: 'Arthur   ', 
     last_name: '    Dent', 
     int_value: 105, 
     float_value: null 
   })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('insert into test_table (first_name,last_name,int_value) values("Arthur   ", "     Dent", 105, null)' ) )
	    })
	    it( f.text('Should return 1 object with insertRecord == 3'), function(){
				return crud.create('test_table', { first_name: 'Arthur     ', last_name: '     Dent', int_value: 105, float_value: 'null' } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.insertRecord ).to.equal('3')
				})
			})
	  })

// update()
	  describe( f.header('update()'), function() {
			before(function() {
				console.log( f.code("crud.update('test_table', { id: 1, int_value: 42, float_value: -42.42 } )" ) )
				console.log( f.sql('update test_table set int_value = 42, float_value = -42.42 where id = 1' ) )
	    })
	    it( f.text('Should return recordsUpdated == 1'), function(){
				return crud.update('test_table', { id: 1, int_value: 42, float_value: -42.42 } ).then(function(res) {
					if (res && res.failed || res.error || res.updateError) console.log( f.error( JSON.stringify(res) ) )
					expect( res.recordsUpdated ).to.equal(1)
				})
			})
	  })

// read() without params
	  describe( f.header('read() without params'), function() {
			before(function() {
				console.log( f.code("crud.read('test_table')" ) )
				console.log( f.sql('select * from test_table' ) )
	    })
	    it( f.text('Should return 3 rows'), function(){
				return crud.read('test_table').then( res => { //function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(3)
				})
			})
	  })

// read() with expression
	  describe( f.header('read() with expression'), function() {
			before(function() {
				console.log( f.code("crud.read('test_table', { id: { gt: 2 }})" ) )
				console.log( f.sql('select * from test_table where id > 2' ) )
	    })
	    it( f.text('Should return 1 row'), function(){
				return crud.read('test_table', { id: { gt: 2 }}).then( res => { 
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
				})
			})
	  })

// getOne() with no params at all
	  describe( f.header('getOne() with no param'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table')" ) )
				console.log( f.sql('select * from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with last_name present'), function(){
				return crud.getOne('test_table').then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.last_name ).to.be.exist
				})
			})
	  })

// getOne()
	  describe( f.header('getOne() with param'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 } )" ) )
				console.log( f.sql('select * from test_table where id = 1 limit 1' ) )
	    })
	    it( f.text('Should return 1 object with last_name == Dent'), function(){
				return crud.getOne('test_table', { id: 1 } ).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.last_name ).to.equal('Dent')
				})
			})
	  })

// count()
	  describe( f.header('count()'), function() {
			before(function() {
				console.log( f.code("crud.count('test_table')" ) )
				console.log( f.sql('select count(*) from test_table' ) )
	    })
	    it( f.text('Should return 1 object with count == 3'), function(){
				return crud.count('test_table').then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.count) ).to.equal(3)
				})
			})
	  })


	})

}

/**
 * crudder test
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const Promise = require('es6-promise').Promise
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionDateTime('datediff'), function() {

		// datediff() on field same date
	  describe( f.header('datediff() field, same date'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { datediff: [':date_value', '1942-12-12'] } }} )") )
				console.log( f.sql('select datediff(date_value, "1942-12-12") as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 0'), function() {
				const param = { 
					fields: [
						{ test: { datediff: [':date_value', '1942-12-12'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(0)
				})
			})
	  })

		// datediff() on field one day before
	  describe( f.header('datediff() field, same date'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { datediff: [':date_value', '1942-12-12'] } }} )") )
				console.log( f.sql('select datediff(date_value, "1942-12-12") as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 1'), function() {
				const param = { 
					fields: [
						{ test: { datediff: [':date_value', '1942-12-11'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(1)
				})
			})
	  })

		// datediff() on field one day after
	  describe( f.header('datediff() field, same date'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { datediff: [':date_value', '1942-12-12'] } }} )") )
				console.log( f.sql('select datediff(date_value, "1942-12-12") as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == -1'), function() {
				const param = { 
					fields: [
						{ test: { datediff: [':date_value', '1942-12-13'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(-1)
				})
			})
	  })

		// datediff() on field, before date
	  describe( f.header('datediff() field, before date'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { datediff: [':date_value', '1941-12-12'] } }} )") )
				console.log( f.sql('select datediff(date_value, "1941-12-12") as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 365'), function() {
				const param = { 
					fields: [
						{ test: { datediff: [':date_value', '1941-12-12'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(365)
				})
			})
	  })

		// datediff() on field, after date
	  describe( f.header('datediff() field, after date'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', { id: 1 }, { fields: [{ test: { datediff: [':date_value', '1943-12-12'] } }} )") )
				console.log( f.sql('select datediff(date_value, "1943-12-12") as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == -365'), function() {
				const param = { 
					fields: [
						{ test: { datediff: [':date_value', '1943-12-12'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(-365)
				})
			})
	  })

		// datediff() on field as second param, before date
	  describe( f.header('datediff() field as second param, before date'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { datediff: ['1941-12-12', ':date_value'] } }} )") )
				console.log( f.sql('select datediff("1941-12-12", date_value) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == -365'), function() {
				const param = { 
					fields: [
						{ test: { datediff: ['1941-12-12', ':date_value'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(-365)
				})
			})
	  })

		// datediff() date1, date2
	  describe( f.header('datediff() from, to'), function() {
			before(function() {
				console.log( f.code("crud.getOne('test_table', {}, { fields: [{ test: { datediff: ['2017-01-01', '2016-12-24'] } }} )") )
				console.log( f.sql('select datediff("2017-01-01", "2016-12-24") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 8'), function() {
				const param = { 
					fields: [
						{ test: { datediff: ['2017-01-01', '2016-12-24'] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( parseInt(res.test) ).to.equal(8)
				})
			})
	  })

	})

}

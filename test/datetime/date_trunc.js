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

module.exports = function(crud, process) {

	describe( f.sectionDateTime('date_trunc'), function() {

//date_trunc year on fixed string
	  describe( f.header('date_trunc year on string'), function() {
      let code = `crud.getOne('test_table', {},
     fields: [
       { test: { date_trunc: ['year', '2020-10-04 22:23:00'] } }
     ]
   })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select date_trunc("year", "2019-10-04 22:23:00") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 2020-01-01 00:00:00'), function() {
				const param = { 
					fields: [
						{ test: { date_trunc: ['year', '2020-10-04 22:23:00'] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('2020-01-01 00:00:00')
				})
			})
	  })

//date_trunc hour on fixed string
	  describe( f.header('date_trunc hour on string'), function() {
      let code = `crud.getOne('test_table', {},
     fields: [
       { test: { date_trunc: ['year', '2020-10-04 22:23:00'] } }
     ]
   })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select date_trunc("hour", "2019-10-04 22:23:00") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 2020-10-04 22:00:00'), function() {
				const param = { 
					fields: [
						{ test: { date_trunc: ['hour', '2020-10-04 22:23:00'] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('2020-10-04 22:00:00')
				})
			})
	  })

//date_trunc second on fixed string
	  describe( f.header('date_trunc second on string'), function() {
      let code = `crud.getOne('test_table', {},
     fields: [
       { test: { date_trunc: ['second', '2020-10-04 22:23:42'] } }
     ]
   })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select date_trunc("second", "2020-10-04 22:23:42") as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 2020-10-04 22:23:42'), function() {
				const param = { 
					fields: [
						{ test: { date_trunc: ['second', '2020-10-04 22:23:42'] } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('2020-10-04 22:23:42')
				})
			})
	  })

//date_trunc year on field
	  describe( f.header('date_trunc year on date field'), function() {
      let code = `crud.getOne('test_table', { id: 1 },
     fields: [
       { test: { date_trunc: ['year', ':date_value'] } }
     ]
   })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select date_trunc("year", date_value) as test from test_table limit 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 1942-01-01 00:00:00'), function() {
				const param = { 
					fields: [
						{ test: { date_trunc: ['year', ':date_value'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('1942-01-01 00:00:00')
				})
			})
	  })

//date_trunc minute on field
	  describe( f.header('date_trunc minute on date field'), function() {
      let code = `crud.getOne('test_table', { id: 1 },
     fields: [
       { test: { date_trunc: ['minute', ':date_value'] } }
     ]
   })`
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql('select date_trunc("minute", date_value) as test from test_table where id = 1' ) )
	    })
	    it( f.text('Should return 1 object with test == 1942-12-12 12:42:00'), function() {
				const param = { 
					fields: [
						{ test: { date_trunc: ['minute', ':date_value'] } }
					]
				}
				return crud.getOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('1942-12-12 12:42:00')
				})
			})
	  })

	})
}

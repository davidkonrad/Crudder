/**
 * crudder test
 *
 * (c) 2026-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionBadInput('Missing or wrong expr (operators)'), function() {

/*
		// missing required operator
		describe( f.header('missing required operator'), function() {
			it( f.text('Should return 12 rows'), function(){
				return crud.get('rel_table', { table_id: undefined }).then(function(res) {
					console.log('res', res)
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(12)
				})
			})
		})
*/
		// bad operator alias
		describe( f.header('bad (none-existing) operator alias { xyz: 2 }'), function() {
			it( f.text('Should return { parseError: "Bad operator definition ..." }'), function(){
				return crud.get('rel_table', { table_id: { xyz: 2 }}).then(function(res) {
					console.log(res)
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.parseError ).to.exist
				})
			})
		})

		// bad operator alias (legal uppercase)
		describe( f.header('bad (uppercase) operator alias { EQ: 2 } '), function() {
			it( f.text('Should return { parseError: "Bad operator definition ..." }'), function(){
				return crud.get('rel_table', { table_id: { EQ: 2 }}).then(function(res) { //would go trough with eq
					console.log(res)
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.parseError ).to.exist
				})
			})
		})

/*
		// bad operator value, undefined
		describe( f.header('bad operator value'), function() {
			it( f.text('Should return { parseError: "Bad operator definition ..." }'), function(){
				return crud.get('rel_table', { table_id: { is: null }}).then(function(res) { 
					console.log('res', res)
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.parseError ).to.exist
				})
			})
		})
*/

	})

}

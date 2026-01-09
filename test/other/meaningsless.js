/**
 * crudder test
 *
 * (c) 2019-  David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionOther('Structured meaninglessness'), function() {

			//code
		let code = `crud.readOne('test_table', { id: 1 }, {
     fields: [
       { a: { ceiling: 42.42 }}, 
       { b: { floor: 42.42 }},
       { c: { abs: -99.99 }},
       { d: { substr: ['abcdefghij', 1, 3] }}, 
       'first_name',
       { e: { reverse: ':last_name' }}
     ]
   })`

		const sql = `select  
           ceiling(42.42) as a,
           floor(42.42) as b,
           abs(-99.99) as c,
           substr("abcdefghi", 1, 3) as d,
           first_name,
           reverse(last_name) as e
         from 
           test_table
         where 
           id = 1`

		// celing, floor, abs, substr, field reverse
		describe( f.header('celing, floor, abs, substr, field, reverse'), function() {
			before(function() {
				console.log( f.code( code ))
				console.log( f.sql( sql ))
			})
			it( f.text('Should return object as {a:"43", b:"42", c:"99.99", d:"abc", first_name:"Arthur", e:"tneD" }'), function() {
				const param = { fields: [
             { a: { ceiling: 42.42 }}, 
             { b: { floor: 42.42 }},
             { c: { abs: -99.99 }},
             { d: { substr: ['abcdefghij', 1, 3] }}, 
             'first_name',
             { e: { reverse: ':last_name' }}
           ]}
				return crud.readOne('test_table', { id: 1 }, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					//can be the case the server have responded with quoted numbers
					;['a','b','c'].forEach( i => res[i] = parseFloat(res[i]))
					expect( JSON.stringify(res) ).to.equal(JSON.stringify({ a:43, b:42, c:99.99, d:'abc', first_name:'Arthur', e:'tneD' }))
				})
			})
		})

	})

}

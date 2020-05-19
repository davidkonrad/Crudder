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

module.exports = function(type, prep, crud, process) {

	describe( f.section( prep.title), ()=> {

		const resolve = function(res) {
			if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
			expect( res[prep.prop] ).to.equal( prep.equal )
		}

	  describe( f.header( prep.header ), ()=> {
			before(() => {
				console.log( f.code( prep.code ))
				console.log( f.sql( prep.sql ))
	    })
	    it( f.text( prep.text ), ()=> {
				switch (type) {
					case 'get': return crud.get( prep.table, prep.params, prep.selectParams).then( res =>	{ return resolve(res) }); break
					case 'getOne': return crud.getOne( prep.table, prep.params, prep.selectParams).then( res =>	{ return resolve(res) }); break
					case 'insert': return crud.insert( prep.table, prep.params).then( res =>	{ return resolve(res) }); break
					default: break;
				}
			})
	  })
	})
}




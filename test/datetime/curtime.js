/**
 * Crudder test
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const dt = require('../lib/dateTime')
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionDateTime('curtime'), function() {

		// curtime() 
		describe( f.header('curtime()'), function() {
			const curTime = dt.curTime_HH_mm_ss()
			it( f.text('Should return 1 object with test == ' +  curTime ), function() { 
				const param = { 
					fields: [
						'first_name',
						{ test: { curtime: null } }
					]
				}
				return crud.getOne('test_table', {}, param).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					const t = res.test.split(':')
					const ct = curTime.split(':')
					const ms = parseInt(ct[2])
					expect( t[0] ).to.equal( ct[0] )
					expect( t[1] ).to.equal( ct[1] )
					//accept 10 ms delay
					expect( parseInt(t[2]) ).to.be.within(ms, ms + 10)
				})
			})
		})

	})

}

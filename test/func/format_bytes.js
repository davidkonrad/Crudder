/**
 * Crudder test
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.sectionFunc('format_bytes'), function() {

		// format_bytes, whereParams
		describe( f.header('format_bytes, whereParams'), function() {
			it( f.text('Should return 1 row with id == 2'), function() {
				const whereParams = { 
					where: [{ format_bytes: ':float_value', eq: '3 Bytes' }]
				}
				return crud.get('test_table', whereParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(1)
					expect( res[0].id ).to.equal(2)
				})
			})
		})

		// format_bytes, whereParams, no match
		// primarily to test if an empty array [] is returned
		describe( f.header('format_bytes, whereParams no match'), function() {
			it( f.text('Should return 0 rows with id == 2'), function() {
				const whereParams = { 
					where: [{ format_bytes: ':float_value', eq: '47 Bytes' }]
				}
				return crud.get('test_table', whereParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.length ).to.equal(0)
				})
			})
		})

		// format_bytes value
		describe( f.header('format_bytes, field and values'), function() {
			it( f.text('Should return 1 object with kb == "12 kB"'), function() {
				const selectParams = { 
					fields: [
						{ test: { format_bytes: ':int_value' }},
						{ bytes: { format_bytes: 123 }},
						{ kb: { format_bytes: 12345 }},
						{ mb: { format_bytes: 12345678 }},
						{ gb: { format_bytes: 123456789123 }}
					]
				}
				return crud.getOne('test_table', {}, selectParams).then(function(res) {
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					if (process.db_provider === 'postgresql') expect( res.kb ).to.equal('12 kB')
					if (process.db_provider === 'mysql') expect( res.kb ).to.equal('12.06 KB')
					if (process.db_provider === 'sqlite') expect( res.kb ).to.equal('12.06 kB')
				})
			})
		})

	})

}

/**
 * crudder test
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const expect = require('chai').expect
const f = require('../lib/formatter')

module.exports = function(crud) {

	describe( f.section('format_bytes'), function() {

		// format_bytes value
		describe( f.header('format_bytes, field and values'), function() {
			it( f.text('Should return 1 object with test == 902fbdd2b1df0c4f70b4a5d23525e932'), function() {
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
					console.log(res)
/*
{
  test: '13 bytes',
  bytes: '123 bytes',
  kb: '12 kB',
  mb: '12 MB',
  gb: '115 GB'
}
*/
					if (res && res.failed || res.error) console.log( f.error( JSON.stringify(res) ) )
					expect( res.test ).to.equal('902fbdd2b1df0c4f70b4a5d23525e932')
				})
			})
		})

	})

}

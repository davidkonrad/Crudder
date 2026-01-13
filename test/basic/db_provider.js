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

 //get db_provider (first test to be run)
	describe('connect', function() {
		describe('...', function() {
			it('', function(){
				return crud.prepared('GetDbProvider').then(function(res) {
					if (res && res.failed || res.error) {
						console.log( f.error( JSON.stringify(res) ) )
						console.log( f.error('Quit test ...') )
						process.exit(1)
					}
					console.log(crud)
					console.log('    db_provider: ' + f.db_provider( res.db_provider ))
					console.log('    tests total: ' + f.db_provider( process.scheduled_tests ))
					console.log('    tests_scheduled: ' + f.db_provider( process.tests_scheduled ))
					console.log('    functions total: ' + f.db_provider( process.scheduled_tests ))
					console.log('    expr total: ' + f.db_provider( process.scheduled_tests ))
					process.db_provider = res.db_provider
					expect( res.db_provider ).to.exist
				})
			})
		})
	})

}

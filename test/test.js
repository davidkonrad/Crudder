/**
 * Crudder Test
 *
 * @copyright Copyright (c) 2019-21 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

require('console.table')
const chalk = require('chalk')
const fetch = require('node-fetch')

//defaults
process.show_sql = false
process.show_code = false
process.host = 'http://localhost/crudder'
process.api_path = '/server/'
process.db_provider = 'sqlite'

const args = JSON.parse(process.env.npm_config_argv).original
args.forEach(function(arg) {
	if (~['-sqlite', '-postgresql', '-mysql'].indexOf(arg)) process.db_provider = arg.replace(/^-/, '')
	if (arg === '-sql') process.show_sql = true
	if (arg === '-code') process.show_code = true
})

const basic_tests = {
	reset : require('./basic/reset'),
	tables : require('./basic/tables'),
	describe : require('./basic/describe'),
	populate : require('./basic/populate'),
	populate_rel : require('./basic/populate_rel'),
	count : require('./basic/count'), 
	delete : require('./basic/delete'),
	update : require('./basic/update'),
	orderby : require('./basic/orderby'),
	groupby : require('./basic/groupby'),  
	prepared : require('./basic/prepared'), 
	field_defs : require('./basic/field_defs'),
	field_alias : require('./basic/field_aliases'),  
	sqlinj : require('./basic/sql-injection'),
}

const andor_tests = {
	eq: require('./basic/and-or'),
}

const join_tests = {
	join: require('./join/join'),
	cross: require('./join/cross'),
	left: require('./join/left'),
	right: require('./join/right'), 
	inner: require('./join/inner'), 
//	test: require('./join/test'),    
}

const string_tests = {
	substr: require('./func/substr'),
	instr: require('./func/instr'),
	ascii: require('./func/ascii'),
	char: require('./func/char'),
	char_length: require('./func/char_length'),
	length: require('./func/length'),
	concat: require('./func/concat'),
	group_concat: require('./func/group_concat'),
	trim: require('./func/trim'),
	upper: require('./func/upper'),
	lower: require('./func/lower'),
	ltrim: require('./func/ltrim'),
	rtrim: require('./func/rtrim'),
	replace: require('./func/replace'),
	rpad: require('./func/rpad'),
	lpad: require('./func/lpad'),
	reverse: require('./func/reverse'),
	left: require('./func/left'),
	right: require('./func/right'),
	strcmp: require('./func/strcmp'),
}	

const datetime_tests = {
	curdate: require('./func/curdate'),
	curtime: require('./func/curtime'),
	now: require('./func/now'),
	unix_timestamp: require('./func/unix_timestamp'),
	date: require('./func/date'),
	date_format: require('./func/date_format'),
	datediff: require('./func/datediff'),
	date_trunc: require('./func/date_trunc'),
	minute: require('./func/minute'),
	hour: require('./func/hour'),
	year: require('./func/year'),
	dayname: require('./func/dayname'),
	day: require('./func/day'),
	month: require('./func/month'),
	monthname: require('./func/monthname'),
	week: require('./func/week'),
	weekday: require('./func/weekday'),
}

const math_tests = {
	abs: require('./func/abs'),
	avg: require('./func/avg'),
	sum: require('./func/sum'),
	round: require('./func/round'),
	ceiling: require('./func/ceiling'),
	floor: require('./func/floor'),
	mod: require('./func/mod'),
	min: require('./func/min'),
	max: require('./func/max'),
	rand: require('./func/rand'),
	sign: require('./func/sign'),
	count: require('./func/count'),
	power: require('./func/power'),
	sqrt: require('./func/sqrt'),
}

const func_tests = {
	truncate: require('./func/truncate'),
	md5: require('./func/md5'),
	$func: require('./func/$func.js'),
}

const expr_tests = {
	eq: require('./expr/eq'),
	not: require('./expr/not'),
	like: require('./expr/like'),
	notlike: require('./expr/notlike'),
	gte: require('./expr/gte'),
	gt: require('./expr/gt'),
	lte: require('./expr/lte'),
	lt: require('./expr/lt'),
	between: require('./expr/between'),
	in: require('./expr/in'),
	notin: require('./expr/notin'),
	is: require('./expr/is'),
	isnot: require('./expr/isnot'),
	regexp: require('./expr/regexp'),
	$multiple: require('./expr/$multiple'),
}

const other_tests = {
	nullupdate: require('./other/nullupdate'),
}

const Crudder = require('../client/crudder.es6') 
const crud = new Crudder({ 
	host: process.host,
	api_path: process.api_path,
	insert: true,
	delete: true,
	update: true,
	fetch: fetch,
	console: console
})

console.log(chalk.underline.bold(' Crudder test '+process.env.npm_package_version))

//if you not want to run all test, comment out test groups from the array below
;[
	basic_tests,
	andor_tests,
	datetime_tests,
	join_tests,
	string_tests,
	math_tests,
	func_tests,
	expr_tests,
	other_tests,

].forEach(function(tests) {
	for (let test in tests) {
		tests[test](crud, process)
	}
})



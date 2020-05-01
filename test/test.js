/**
 * crudder test
 *
 * @copyright Copyright (c) 2019-20 David Konrad, davidkonrad at gmail com
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const chalk = require('chalk')
const fetch = require('node-fetch')

//defaults
process.show_sql = false
process.show_code = false
process.DbProvider = 'sqlite'

const args = JSON.parse(process.env.npm_config_argv).original
args.forEach(function(a) {
	if (~['-mysql','-postgre','-sqlite'].indexOf(a)) process.DbProvider = a.substr(1)
	if (a === '-sql') process.show_sql = true
	if (a === '-code') process.show_code = true
})

const basic_tests = {
	describe : require('./basic/describe'),
	populate : require('./basic/populate'),
	delete : require('./basic/delete'), //or remove
	prepared : require('./basic/prepared'), 
	field_defs: require('./basic/field_defs'), 
	sqlinj : require('./basic/sql-injection'),
}

const join_tests = {
	leftjoin: require('./join/leftjoin'),  
}

const func_tests = {
	substr: require('./func/substr'),
	instr: require('./func/instr'),
	ascii: require('./func/ascii'),
	char: require('./func/char'),
	char_length: require('./func/char_length'),
	length: require('./func/length'),
	concat: require('./func/concat'),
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
	
	curdate: require('./func/curdate'),
	curtime: require('./func/curtime'),
	now: require('./func/now'),
	unix_timestamp: require('./func/unix_timestamp'),
	date: require('./func/date'),
	date_format: require('./func/date_format'),
	datediff: require('./func/datediff'),
	minute: require('./func/minute'),
	hour: require('./func/hour'),
	year: require('./func/year'),
	dayname: require('./func/dayname'),
	day: require('./func/day'),
	month: require('./func/month'),
	monthname: require('./func/monthname'),
	week: require('./func/week'),
	weekday: require('./func/weekday'),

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

const crudder = require('../client/crudder.es6') 
const crud = new crudder({ 
	host: 'http://localhost/crudder',
	api_path:'/server/',
	insert: true,
	delete: true,
	update: true,
	fetch: fetch,
	console: console
})

console.log(chalk.underline.bold(' Crudder test v0.0.2 '));

for (let test in basic_tests) {
	basic_tests[test](crud)
}
for (let test in join_tests) {
	join_tests[test](crud)
}

/*
for (let test in func_tests) {
	func_tests[test](crud)
}
for (let test in expr_tests) {
	expr_tests[test](crud)
}
for (let test in other_tests) {
	other_tests[test](crud)
}
*/



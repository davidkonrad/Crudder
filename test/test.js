/**
 * crudder Test
 *
 * (c) 2024- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

require('console.table')
const chalk = require('chalk')

console.json = function(json) {
	console.log( JSON.stringify(json, null, 4))
}

//defaults
console.log(process.env)
//console.log(process.argv)

process.show_sql = process.env.npm_config_sql ? true : false
process.show_code = process.env.npm_config_code ? true : false

//console.log(process.env.npm_config_sql, process.env.npm_config_code)
//console.log(process.show_sql, process.show_code)

process.host = 'http://localhost/crudder'
process.api_path = '/server/'
process.db_provider = process.env.npm_config_provider ? process.env.npm_config_provider : 'mysql'
process.encrypt = process.env.npm_config_encrypt ? true : false

const basic_tests = {
	reset : require('./basic/reset'),
	tables : require('./basic/tables'),
	describe : require('./basic/describe'),
	populate : require('./basic/populate'),
	populate_rel : require('./basic/populate_rel'),
	populate_json : require('./basic/populate_json'),
	count : require('./basic/count'), 
	delete : require('./basic/delete'),
	update : require('./basic/update'),
	orderby : require('./basic/orderby'),
	groupby : require('./basic/groupby'),
	limitOffset : require('./basic/limit-offset'),
	prepared : require('./basic/prepared'), 
	having : require('./basic/having'),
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
	ascii: require('./string/ascii'),
	char: require('./string/char'),
	char_length: require('./string/char_length'),
	concat: require('./string/concat'),
	group_concat: require('./string/group_concat'),
	initcap: require('./string/initcap'),
	instr: require('./string/instr'),
	left: require('./string/left'),
	length: require('./string/length'),
	lower: require('./string/lower'),
	lpad: require('./string/lpad'),
	ltrim: require('./string/ltrim'),
	replace: require('./string/replace'),
	reverse: require('./string/reverse'),
	right: require('./string/right'),
	rpad: require('./string/rpad'),
	rtrim: require('./string/rtrim'),
	strcmp: require('./string/strcmp'),
	substr: require('./string/substr'),
	trim: require('./string/trim'),
	upper: require('./string/upper'),
}	

const datetime_tests = {
	curdate: require('./datetime/curdate'),
	curtime: require('./datetime/curtime'),
	date: require('./datetime/date'),
	datediff: require('./datetime/datediff'),
	date_format: require('./datetime/date_format'),
	date_trunc: require('./datetime/date_trunc'),
	day: require('./datetime/day'),
	dayname: require('./datetime/dayname'),
	hour: require('./datetime/hour'),
	month: require('./datetime/month'),
	monthname: require('./datetime/monthname'),
	now: require('./datetime/now'),
	minute: require('./datetime/minute'),
	second: require('./datetime/second'),
	unix_timestamp: require('./datetime/unix_timestamp'),
	week: require('./datetime/week'),
	weekday: require('./datetime/weekday'),
	year: require('./datetime/year'),
}

const math_tests = {
	abs: require('./math/abs'),
	avg: require('./math/avg'),
	ceiling: require('./math/ceiling'),
	count: require('./math/count'),
	floor: require('./math/floor'),
	max: require('./math/max'),
	min: require('./math/min'),
	mod: require('./math/mod'),
	pi: require('./math/pi'),
	power: require('./math/power'),
	rand: require('./math/rand'),
	round: require('./math/round'),
	sign: require('./math/sign'),
	sqrt: require('./math/sqrt'),
	sum: require('./math/sum'),
	truncate: require('./math/truncate'),
}

const func_tests = {
	coalesce: require('./func/coalesce'),
	find_in_set: require('./func/find_in_set'), 
	md5: require('./func/md5'),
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

const json_tests = {
	json_extract: require('./json/json_extract'),
	//json_array: require('./json/json_array'),
	//json_value: require('./json/json_value'),
}

const alias_tests = {
	functions: require('./alias/functions'),
	methods: require('./alias/methods'),
}

const other_tests = {
	nullupdate: require('./other/nullupdate'),
	native: require('./other/native'),
	field_defs : require('./other/field_defs'),
	field_alias : require('./other/field_aliases'),
	meaningsless : require('./other/meaningsless'),
	sqlinj : require('./other/sql-injection'),
	delete_catch_all_positives: require('./other/delete-catch-all-positives'),
}

const Crudder = require('../client/Crudder') 
const crud = new Crudder({ 
	host: process.host,
	api_path: process.api_path,
//	console_raw_response: true,
//	console_get_data: true,
	insert: true,
	delete: true,
	update: true,
})

console.log(chalk.underline.bold(' Crudder test ' + process.env.npm_package_version))

;[
	// mandatory
	basic_tests,
	// comment not needed tests out
/*
	expr_tests,
	andor_tests,
	datetime_tests,
	string_tests,
	math_tests,
	func_tests,
	json_tests,
*/
	join_tests,
/*
	other_tests,
	alias_tests,
*/
].forEach(function(tests) {
	for (const test in tests) {
		tests[test](crud, process)
	}
})







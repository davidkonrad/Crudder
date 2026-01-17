/**
 * crudder test
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
**/

const chalk = require('chalk')
const indent = '      '
const b = (s) => ' ' + s + ' ' //beautify

const old_log = console['log'].bind(console)
console['log'] = function() {
	if (arguments[0] === '') return
	old_log.apply(console, arguments)
}

module.exports = {
	indent: indent,
	code: function(s) {
		s = s.split(/\n/)
		s = s.join("\r\n" + indent)
		return process.show_code
			? chalk.blue.bold( indent + '{} ') + chalk.yellow.bold(s)
			: ''
	},
	sql: function(s) {
		return process.show_sql 
			//? chalk.blue.bold( indent + '~~ ') + chalk.magenta.bold(s)
			? chalk.blue.bold( indent + '~~ ') + chalk.magentaBright.bold(s)
			: ''
	},
	db_provider: function(s) {
		return chalk.rgb(69, 191, 85).bold(s)
	},
	green: function(s) {
		return chalk.rgb(0,100,0).bold(s) //dark green
	}, 
	section: function(s) {
		return chalk.white.bgBlue.bold( b(s) )
	},
	sectionAlias: function(s) {
		return chalk.black.bgWhite.bold( b(s) )
	},
	sectionExpr: function(s) {
		return chalk.white.bgCyan.bold( b(s) )
	},
	sectionBasic: function(s) {
		return chalk.white.bgBlue.bold( b(s) )
	},
	sectionStructures: function(s) {
		return chalk.black.blueBright.bold( b(s) )
	},
	sectionDateTime: function(s) {
		return chalk.yellow.bgBlack.bold( b(s) )
	},
	sectionString: function(s) {
		return chalk.magentaBright.bgBlack.bold( b(s) )
	},
	sectionMath: function(s) {
		return chalk.cyanBright.bgBlack.bold( b(s) )
	},
	sectionJoin: function(s) {
		return chalk.bgMagenta.bold( b(s) )
	},
	sectionJSON: function(s) {
		return chalk.yellow.bgMagenta.bold( b(s) )
	},
	sectionOther: function(s) {
		return chalk.blue.yellow.bold( b(s) )
	},
	sectionFunc: function(s) {
		return chalk.cyan.bgBlackBright.bold( b(s) )
	},
	sectionBadInput: function(s) {
		return chalk.white.bgRed.bold( b(s) )
	},
	header: function(s) {
		return chalk.white.bold(s)
	},
	text: function(s) {
		return chalk.white(s)
	},
	error: function(s) {
		return chalk.red( indent + s )
	},
	warn: function(s) {
		return chalk.yellow( indent + s )
	}

}
	


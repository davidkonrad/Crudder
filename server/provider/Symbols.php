<?php
/**
 * Crudder
 * @copyright Copyright (c) 2019-21 David Konrad, davidkonrad at gmail com
 * @license Licensed under the MIT License; see LICENSE.md
 *
 */


//PHP < 5.5.6 does not support array constants
//That is the reason for the peculiar setup below

define('Operators', serialize(array(
	'eq' => array('|', ':'),
	'not' => array('|', '|'),
	'like' => array('{', '}'),
	'notLike' => array('}', '{'),
	'gte'=> array('*', '('),
	'gt'=> array('*', ')'),
	'lte'=> array(')', '*'),
	'lt'=> array('(', '*'),
	'regexp'=> array('(', ')'),
	'between'=> array('^', '|'),
	'notBetween'=> array('|', '^'),
	'in'=> array('~', '|'),
	'notIn'=> array('|', '~'),
	'is'=> array('*', '}'),
	'isNot'=> array('*', '{')
)));

define('Func', serialize(array(
	'ascii' => array('|', '%'),
	'char' => array('|', '>'),
	'char_length' => array('|', ')'),
	'concat' => array('|', '!'),
	'group_concat' => array('|', '¡'),
	'initcap' => array('|', '`'),
	'instr' => array('|', '<'),
	'left' => array('|', '¤'),
	'length' => array('|', '£'),
	'lower' => array('|', '&'),
	'lpad' => array('|', '\\'), 
	'ltrim' => array('|', '{'),
	'replace' => array('|', ']'),
	'reverse' => array('|', '$'),
	'right' => array('|', '@'),
	'rpad' => array('|', '-'),
	'rtrim' => array('|', '}'),
	'strcmp' => array('|', '('),
	'substr' => array('|', '*'),
	'trim' => array('|', ':'),
	'upper' => array('|', '+'),

	'coalesce' => array('$', '%'),
	'count' => array('$', '*'),
	'find_in_set' => array('|', '='),
	'format_bytes' => array('$', ':'),
	'md5' => array('|', '['),

	'abs' => array('{', ':'),
	'avg' => array('{', '%'),
	'ceiling' => array('{', '&'),
	'floor' => array('{', '_'),
	'max' => array('{', '$'),
	'min' => array('{', ']'),
	'mod' => array('{', '|'),
	'pi' => array('{', '§'),
	'power' => array('{', '!'),
	'rand' => array('{', '<'),
	'round' => array('{', '~'),
	'sign' => array('{', '¤'),
	'sqrt' => array('{', '\\'),
	'sum' => array('{', '='),
	'truncate' => array('{', '*'),

	'curdate' => array(']', '-'),
	'curtime' => array(']', ':'),
	'date' => array(']', '{'),
	'datediff' => array(']', '('),
	'date_format' => array(']', '}'),
	'date_trunc' => array(']', ']'),
	'day' => array(']', '~'),
	'dayname' => array(']', '*'),
	'dayofyear' => array(']', '\\'),
	'hour' => array(']', '&'),
	'minute' => array(']', '#'),
	'month' => array(']', '='),
	'monthname' => array(']', '_'),
	'now' => array(']', ')'),
	'second' => array(']', '!'),
	'unix_timestamp' => array(']', '¤'),
	'week' => array(']', '%'),
	'weekday' => array(']', ';'),
	'year' => array(']', '.'),

	'json_extract' => array('[', ';'),
	'json_array' => array('[', '*'),

	'as' => array('=', '='),
)));

$fu11d = unserialize(Func);

define('Func_aliases', serialize(array(
	'average' => $fu11d['avg'],
	'character_length' => $fu11d['char_length'],
	'ceil' => $fu11d['ceiling'],
	'current_date' => $fu11d['curdate'],
	'current_time' => $fu11d['curtime'],
	'current_timestamp' => $fu11d['now'],
	'lcase' => $fu11d['lower'],
	'mid' => $fu11d['substr'],
	'month_name' => $fu11d['monthname'],
	'position' => $fu11d['instr'],
	'random' => $fu11d['rand'],
	'substring' => $fu11d['substr'],
	'trunc' => $fu11d['truncate'],
	'ucase' => $fu11d['upper']
)));

$OperatorsU11d = unserialize(Operators);
$FuncU11d = array_merge( $fu11d, unserialize(Func_aliases) );

class Symbols {

	public static function operators() {
		global $OperatorsU11d;
		return $OperatorsU11d; 
	}

	public static function func() {
		global $FuncU11d; 
		return $FuncU11d; 
	}

	public static $_and = '%'; 
	public static $_or = '$';
	public static $_where = '!';

	public static function andOrWhere() {
		return array(self::$_and, self::$_or, self::$_where);
	}

	public static $fieldSep = ':=';
	public static $fieldParamSep = '=:';
	public static $joinFieldParamSep = '&';
	public static $fieldParamParamSep = '±';
	public static $fieldIndicator = ':';
	public static $functionIndicator = '()';
	public static $clauseSep = '@';
	public static $leftjoinSep = '^';

	public static function joinType($type) {
		$joinTypes = array(
			'j' => 'join',
			'lj' => 'left join',
			'loj' => 'left outer join',
			'rj' => 'right join',
			'roj' => 'right outer join',
			'ij' => 'inner join',
			'cj' => 'cross join',
			'fj' => 'full join',
			'foj' => 'full outer join'
		);
		return isset($joinTypes[$type]) ? $joinTypes[$type] : false;
	}

	public static function date_func() {
		return array(
			'now()', 'now', 
			'current_timestamp()', 'current_timestamp',
			'current_date()', 'current_date', 'curdate', 'curdate()',
			'current_time()', 'current_time', 'curtime()',
			'localtimestamp()', 'localtime()'
		);
	}

	public static $NULL = 'NULL';
	public static function isNull($s) {
		return !isset($s) || strtolower($s) === 'null';
	}

	public static function isEmpty($s) {
		return !isset($s) || $s == "''" || $s == '""' || $s == 'NULL';
	}

	public static function crlf($s) {
		return preg_replace('/\s+/', ' ', trim($s));
	}

	public static function isField($s) {
		return isset($s[0]) && $s[0] === self::$fieldIndicator;
	}

}

?>

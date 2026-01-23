<?php
/**
 * SQLite DbProvider for Crudder
 *
 * (c) 2019- David Konrad, <davidkonrad at gmail com>
 * @license Licensed under the MIT License; see LICENSE.md
 *
 */


/**
 * does not support charset, timezone
*/

class DbProvider extends DbAbstract {

	public function __construct() { 
		parent::__construct();

		try {
			$this->pdo = new PDO('sqlite:'.$this->database);
			/*
				If you get no output, and no error messages:
				$this->pdo->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION );
			*/
			$this->pdo->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION );

			/*
				With SQLite PHP functions can be used as polyfillers. This is convenient ONLY for "dumb" functions
				that not is expected to perform any DBMS specific action and is expected to never raise PDOExceptions. 
				
				If a "native" or aliased SQL function can fail and raise a PDOException, the PHP polyfiller will fail 
				in test because it will fail "silently" and not raise the expected exception (the query will probably 
				success where it "should" fail).  As seen in the fnAlias implementation the polyfill is sometimes overridden
				so a real exception can be raised, in order to maintain homogeneity across DbProviders
			*/
			$this->pdo->sqliteCreateFunction('ascii', function($s = null) {
				return !Symbols::isNull($s) ? ord($s) : 0;
			});

			$this->pdo->sqliteCreateFunction('dayname', function($s = null) {
				if (!isset($s)) $s='now';
				$s = strtotime($s);
				return $s !== false ? date('l', $s) : 'null';
			});

			$this->pdo->sqliteCreateFunction('monthname', function($s = null) {
				if (!isset($s)) $s='now';
				$s = strtotime($s);
				return $s !== false ? date('F', $s) : 'null';
			});

			$this->pdo->sqliteCreateFunction('find_in_set', function($find = null, $set = null) {
				$set = explode(',', $set);
				return array_search($find, $set) + 1;
			});

			$this->pdo->sqliteCreateFunction('format_bytes', function($s = null) {
				//round if $d is less than 1024, we cannot have 3.14 Bytes anyway
				if (is_numeric($s) && $s < 1024) $s = round($s); 
				$precision = 2;
				$units = [' bytes', ' kB', ' MB', ' GB', ' TB']; 
				$bytes = max($s, 0); 
				$pow = floor(($bytes ? log($bytes) : 0) / log(1024)); 
				$pow = min($pow, count($units) - 1); 
				$bytes /= pow(1024, $pow);
				Log::debug('format_bytes: '.$bytes);
		    return round($bytes, 2).$units[$pow]; 
			});

			$this->pdo->sqliteCreateFunction('initcap', function($s = null) {
				return ucwords(strtolower($s));
			});

			$this->pdo->sqliteCreateFunction('md5', function($a = null) {
				return md5($a);
			});

			$this->pdo->sqliteCreateFunction('mod', function($a = null, $b = null) {
				return $a % $b; //!
			});

			$this->pdo->sqliteCreateFunction('pi', function() {
				return pi();
			});

			$this->pdo->sqliteCreateFunction('power', function($a = null, $b = null) {
				return pow($a, $b);
			});

			//https://stackoverflow.com/a/18484596/1407478
			$this->pdo->sqliteCreateFunction('regexp', function($pattern, $data, $delimiter = '~', $modifiers = 'isuS') {
				if (isset($pattern, $data) === true) {
					return (preg_match(sprintf('%1$s%2$s%1$s%3$s', $delimiter, $pattern, $modifiers), $data) > 0);
				}
				return null;
			});

			$this->pdo->sqliteCreateFunction('reverse', function($s = null) {
				return !Symbols::isNull($s) ? strrev($s) : '';
			});

			$this->pdo->sqliteCreateFunction('sign', function($s = null) {
				if ((int)$s > 0) return '+1';
				if ((int)$s < 0) return '-1';
				return '0';
			});

			$this->pdo->sqliteCreateFunction('sqrt', function($s = null) {
				return sprintf('%g', sqrt($s));
			});

			$this->pdo->sqliteCreateFunction('truncate', function($a = null, $b = null) {
				//only way to return without implicit rounding
				$t = sprintf('%.'.($b+1).'f', $a);
				return substr($t, 0, strlen($t)-1);
			});

			//set db_quote_char
			$this->db_quote_char = $this->s('')[0];

		} catch(PDOException $e) {
			if ($this->LOG_ERR) Log::err($e->getMessage());
			return array('error' => $e->getMessage());
		}
	}

	protected function nativeAlias($fn) {
		$fn = strtolower(substr($fn, 0, -2));
		switch ($fn) {
			case 'curdate':
			case 'now':
				return "date('now')";
				break;
			
			default:
				return $fn.'()';
				break;
		}
	}

	protected function fnAlias($fn, $p = array()) {
		switch ($fn) {
			case 'char_length':
				return 'length('.$this->fieldOrStr($p[0]).')';
				break;

			case 'curdate':
				return "date('now', 'localtime')";
				break;

			case 'curtime':
				return "time('now', 'localtime')";
				break;	

			case 'datediff':
				return "(round(julianday(".$this->fieldOrStr($p[0]).")) - round(julianday(".$this->fieldOrStr($p[1]).")))";
				break;	

			case 'date_format':
				return "strftime(".$this->s($p[1]).", ".$this->fieldOrStr($p[0]).")";
				break;	

			case 'group_concat':
				if (Symbols::isNull($p[0])) return 'force_error()'; 
				if (count($p) === 1) return "group_concat(".$this->fieldOrStr($p[0]).")";
				if (count($p) === 2) return "group_concat(".$this->fieldOrStr($p[0]).", ".$this->fieldOrStr($p[1]).")";
				break;
	
			case 'rand':
				return 'random()';
				break;

			case 'ceiling': 
				$v = $this->fieldOrStr($p[0]);
				//the cast struct will return 1 on illegal 'abc' and null, so we force a SQL error to ensure homogeneity between DbProviders
				$f = (!$this->isField($p[0]) && !is_numeric($p[0])) ? '_' : '';
				return $f.'(cast ('.$v.' as int ) + ('.$v.' > cast ('.$v.' as int )))';
				break;

			case 'floor': 
				$v = $this->fieldOrStr($p[0]);
				return '(cast ('.$v.' as int ) - ('.$v.' < cast ('.$v.' as int )))';
				break;

			case 'now':
				return "(date('now', 'localtime') || ' ' || time('now'))";
				break;	

			case 'unix_timestamp':
				return "strftime('%s', 'now')";
				break;	

			case 'minute':
				return Symbols::isNull($p[0])
					? "strftime('%M', time('now', 'localtime'))"
					: "strftime('%M', ".$this->fieldOrStr($p[0]).")";
				break;

			case 'second':
				return Symbols::isNull($p[0])
					? "strftime('%S', time('now', 'localtime'))"
					: "strftime('%S', ".$this->fieldOrStr($p[0]).")";
				break;

			case 'hour':
				return Symbols::isNull($p[0])
					? "strftime('%H', time('now', 'localtime'))"
					: "strftime('%H', ".$this->fieldOrStr($p[0]).")";
				break;

			case 'year':
				return Symbols::isNull($p[0])
					? "strftime('%Y', date('now', 'localtime'))"
					: "strftime('%Y', ".$this->fieldOrStr($p[0]).")";
				break;

			case 'month':
				return Symbols::isNull($p[0])
					? "strftime('%m', date('now', 'localtime'))"
					: "strftime('%m', ".$this->fieldOrStr($p[0]).")";
				break;

			case 'monthname':
				return Symbols::isNull($p[0])
					? "monthname(date('now', 'localtime'))"
					: false;
				break;

			case 'week':
				return Symbols::isNull($p[0])
					? "strftime('%W', date('now', 'localtime'))+1"
					: "strftime('%W', ".$this->fieldOrStr($p[0]).")+1"; 
				break;

			case 'weekday':
				return Symbols::isNull($p[0])
					? "strftime('%w', date('now', 'localtime'))"
					: "strftime('%w', ".$this->fieldOrStr($p[0]).")";
				break;

			case 'dayname' :
				return Symbols::isNull($p[0])
					? "dayname(	date('now', 'localtime') )"
					: "dayname(".$this->fieldOrStr($p[0]).")";
				break;

			case 'day' :
				return Symbols::isNull($p[0])
					? "strftime('%d', date('now', 'localtime'))"
					: "strftime('%d', ".$this->fieldOrStr($p[0]).")";
				break;

			case 'dayofyear' :
				return Symbols::isNull($p[0])
					? "strftime('%j', date('now', 'localtime'))"
					: "strftime('%j', ".$this->fieldOrStr($p[0]).")";
				break;

			case 'date':
				return isset($p[0]) && $p[0] === 'now'
					? "date('now', 'localtime')"
					: false;
				break;

			case 'sign':
				return isset($p[0]) && (is_numeric($p[0]) || Symbols::isField($p[0])) 
					? false 
					: 'forcerror()';
				break;

			case 'truncate' :
				return Symbols::isNull($p[0])	
					? "force_error()"	
					: false;
				break;

			case 'power':
				if (Symbols::isNull($p[0])) return 'force_error()';
				if (!$this->isField($p[0]) && !is_numeric($p[0])) return 'force_error()';
				if ($this->isField($p[0]) && !isset	($p[1])) return 'force_error()';
				return false;
				break;

			case 'concat': 
				$r = '';
				foreach($p as $param) {
					if ($r !== '') $r.=' || ';
					$r .= $this->fieldOrStr($param);
				}
				return '('.$r.')';
				break;

			case 'left':
				return "substr(".$this->fieldOrStr($p[0]).",1,".$p[1].")";
				break;

			case 'right':
				return "substr(".$this->fieldOrStr($p[0]).",-".$p[1].")";
				break;

			case 'strcmp' : 
				return "case when ".$this->fieldOrStr($p[0])." == ".$this->fieldOrStr($p[1])." then 0 else 1 end";
				break;

			case 'date_trunc':
				switch (strtolower($p[0])) {
					/* we skip millennium, century, decade, quarter, week, milliseconds, microseconds */
					case 'year':
						return 'strftime("%Y-01-01 00:00:00", '.$this->fieldOrStr($p[1]).')'; break;
					case 'month':
						return 'strftime("%Y-%m-01 00:00:00", '.$this->fieldOrStr($p[1]).')'; break;
					case 'day':
						return 'strftime("%Y-%m-%d 00:00:00", '.$this->fieldOrStr($p[1]).')'; break;
					case 'hour':
						return 'strftime("%Y-%m-%d %H:00:00", '.$this->fieldOrStr($p[1]).')'; break;
					case 'minute':
						return 'strftime("%Y-%m-%d %H:%M:00", '.$this->fieldOrStr($p[1]).')'; break;
					case 'second':
						return 'strftime("%Y-%m-%d %H:%M:%S", '.$this->fieldOrStr($p[1]).')'; break;
					default:
						break;
				}
				break;

			//lpad, rpad: https://stackoverflow.com/a/35060424/1407478
			case 'lpad':
				$pad = str_pad('', $p[1], $p[2]);
				return 'substr("'.$pad.'" || '.$p[0].', -'.$p[1].', '.$p[1].')';
				break;

			case 'rpad':
				$pad = str_pad('', $p[1], $p[2]);
				return 'substr('.$p[0].' || "'.$pad.'", 1, '.$p[1].')';
				break;

		}
		return false;
	}

	protected function exprAlias($expr, $field, $value) {
		switch ($expr) {
			case 'not':
				return Symbols::isNull($value) 
					? $field.' is not null'
					: $field.' <> '.$this->fieldOrStr($value);
				break;
		}	
		return false;
	}

	protected function desc_db($return_sql = false) {
		$sql = 'select name from sqlite_master where type="table"';
		if ($return_sql) return  $sql;
		$res = json_decode( $this->queryJSON( $sql ));
		$ret = array();
		if (isset($res->error)) {
			return json_encode( array('describeError' => $res->error) );
		}
		foreach($res as $r) {
			if ($r->name !== 'sqlite_sequence') $ret[] = array(
				'name' => $r->name,
				'rowcount' => 0 //TODO: get rowcount in subquery
			);
		}
		return json_encode($ret);
	}

	protected function desc($table, $return_sql = false) {
		$sql = 'PRAGMA table_info(['.$this->un_quote_char($table).'])';
		if ($return_sql) return $sql;
		$res = json_decode( $this->queryJSON( $sql) );
		$ret = array();
		foreach($res as $r) {
			$ret[] = array(
				'cid' => $r->cid,
				'name' => $r->name,
				'type' => $r->type,
				'null' => $r->notnull == 1 ? 'NO' : 'YES',
				'default' => $r->dflt_value,
				'pk' => $r->pk
			);
		}
		return json_encode($ret);
	}

/**
	* Any string value is quoted, and inside quotes is escaped. 
	* Along with ATTR_EMULATE_PREPARES == false will this prevent SQL injection
	* ;drop table user;-- as an evil attempt will insert ';drop table user;--' as field value
	* Please report any mistakes with this approach
	*/
	protected function s($s) {
		return $this->pdo->quote($s);
	}

	//filter out ["00000",null,null] == no error
	protected function error() {
		$err = $this->pdo->errorInfo();
		$err = ($err && is_array($err) && $err[0] != '00000') ? implode(';', $err) : false;
		return $err;
	}

	protected function affected($args = null) {
		return $this->last_affected;
	}

	protected function lastInsertId($args = null) {
		return $this->pdo->lastInsertId();
	}

}

?>

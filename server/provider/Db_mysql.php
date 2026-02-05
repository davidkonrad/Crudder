<?php
/**
 * MySQL / MariaDB DbProvider for Crudder
 *
 * (c) 2019- David Konrad, <davidkonrad at gmail com>
 * @license Licensed under the MIT License; see LICENSE.md
 *
 */

class DbProvider extends DbAbstract {
	public $pdo;

	public function __construct() { 
		parent::__construct();

		$dsn = 'mysql:host='.$this->hostname.';dbname='.$this->database.';';
		if (isset($this->collate)) $dsn .= 'collation_server='.$this->collate.';';
		if (isset($this->charset)) $dsn .= 'character_set_server='.$this->charset.';charset='.$this->charset.';'; //
		if (isset($this->useUnicode)) $dsn .= 'useUnicode='.$this->useUnicode.';';

		try {
			$this->pdo = new PDO($dsn, $this->username, $this->password);

			if (isset($this->charset)) $this->pdo->exec('SET NAMES '.$this->charset);

			/*
				If you get no output, and no error messages:
				$this->pdo->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION );
			*/
			//$this->pdo->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION );
			//$this->pdo->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_SILENT );
			//$this->pdo->setAttribute( PDO::ATTR_ERRMODE, isset($this-> PDO::ERRMODE_SILENT );


			//set db_quote_char
			$this->db_quote_char = $this->s('')[0];

//			$this->pdo->exec("CREATE FUNCTION IF NOT EXISTS INITCAP (input VARCHAR(255))
			$this->pdo->exec("CREATE OR REPLACE FUNCTION INITCAP (input VARCHAR(255))
				RETURNS VARCHAR(255)
				DETERMINISTIC
				BEGIN
					DECLARE len INT;
					DECLARE i INT;
					SET len = CHAR_LENGTH(input);
					SET input = LOWER(input);
					SET i = 0;
					WHILE (i < len) DO
						IF (MID(input,i,1) NOT RLIKE '^[A-Z]' OR i = 0) THEN
							IF (i < len) THEN
								SET input = CONCAT(
								LEFT(input,i),
								UPPER(MID(input,i + 1,1)),
								RIGHT(input,len - i - 1)
							);
							END IF;
						END IF;
						SET i = i + 1;
					END WHILE;
				RETURN input;
			END;
			");	

//			$this->pdo->exec("CREATE FUNCTION IF NOT EXISTS format_bytes (bytes TEXT)
				$this->pdo->exec("CREATE OR REPLACE FUNCTION format_bytes (bytes TEXT)
		    RETURNS TEXT
		    SQL SECURITY INVOKER
		    DETERMINISTIC
		    NO SQL
				BEGIN
				  IF bytes IS NULL THEN RETURN NULL;
				  ELSEIF bytes >= 1125899906842624 THEN RETURN CONCAT(ROUND(bytes / 1125899906842624, 2), ' PB');
				  ELSEIF bytes >= 1099511627776 THEN RETURN CONCAT(ROUND(bytes / 1099511627776, 2), ' TB');
				  ELSEIF bytes >= 1073741824 THEN RETURN CONCAT(ROUND(bytes / 1073741824, 2), ' GB');
				  ELSEIF bytes >= 1048576 THEN RETURN CONCAT(ROUND(bytes / 1048576, 2), ' MB');
				  ELSEIF bytes >= 1024 THEN RETURN CONCAT(ROUND(bytes / 1024, 2), ' KB');
				  ELSE RETURN CONCAT(ROUND(bytes, 0), ' bytes');
				  END IF;
				END;
			");
	
		} catch(PDOException $e) {
			if ($this->LOG_ERR) Log::err($e->getMessage());
			return array('error' => $e->getMessage());
		}
	}

	protected function desc_db($return_sql = false) {
		$sql = 'select * from information_schema.tables where table_schema = "'.$this->database.'"';
		if ($return_sql) return $sql;
		$res = json_decode( $this->queryJSON( $sql) );
		$ret = array();
		if (isset($res->error)) {
			return json_encode( array('describeError' => $res->error) );
		}
		foreach($res as $r) {
			$ret[] = array(
				'name' => $r->TABLE_NAME,
				'rowcount' => $r->TABLE_ROWS
			);
		}
		return json_encode($ret);
	}

	protected function desc($table, $return_sql = false) {
		if ($return_sql) return 'describe '.$table;
		$res = json_decode( $this->queryJSON('describe '.$table) );
		if (isset($res[0]->error)) {
			return json_encode( array('describeError' => $res[0]->error) );
		}
		if (is_bool($res)) {
			return json_encode( array('describeError' => '') );
		}
		$ret = array();
		foreach($res as $r) {
			$ret[] = array(
				'name' => $r->Field,
				'type' => $r->Type,
				'null' => $r->Null,
				'default' => $r->Default,
				'extra' => $r->Extra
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
		//return $this->pdo->quote($s);
		//this could be used as a fallback?
		if (is_null($s)) $s = '';
		$search = array("\\",  "\x00", "\n",  "\r",  "'",  '"', "\x1a");
		$replace = array("\\\\","\\0","\\n", "\\r", "\'", '\"', "\\Z");
		return '"'.str_replace($search, $replace, $s).'"';
	}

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

	protected function nativeAlias($fn) {
		return $fn;
/*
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
*/
	}

	protected function fnAlias($fn, $p = array()) {
		switch ($fn) {
			case 'trim':
				return count($p) === 2 
					? 'trim(both '.$this->s($p[1]).' from '.$this->fieldOrStr($p[0]).')'
					: 'trim('.$this->fieldOrStr($p[0]).')';
				break;

			case 'rtrim':
				return count($p) === 2 
					? 'trim(trailing '.$this->s($p[1]).' from '.$this->fieldOrStr($p[0]).')'
					: 'rtrim('.$this->fieldOrStr($p[0]).')';
				break;

			case 'ltrim':
				return count($p) === 2 
					? 'trim(leading '.$this->s($p[1]).' from '.$this->fieldOrStr($p[0]).')'
					: 'ltrim('.$this->fieldOrStr($p[0]).')';
				break;

			case 'group_concat': 
				if (Symbols::isNull($p[0])) return 'force_error()'; 
				if (count($p) === 1) return "group_concat(".$this->fieldOrStr($p[0]).")";
				if (count($p) === 2) return "group_concat(".$this->fieldOrStr($p[0])." SEPARATOR ".$this->fieldOrStr($p[1]).")";
				break;

			case 'date':
				return $p[0] === 'now'
					? 'curdate()'
					: 'date('.$this->fieldOrStr($p[0]).')';
				break;

			case 'datediff': 
				if (count($p) !== 2) return 'force_error()'; 
				return "datediff(".$this->fieldOrStr($p[0]).", ".$this->fieldOrStr($p[1]).")";
				break;

			case 'json_extract':
				return "json_unquote(json_extract(".$this->fieldOrStr($p[0]).", '$.".$p[1]."'))";
				break;

			case 'date_trunc':
				switch (strtolower($p[0])) {
					/* we skip millennium, century, decade, quarter, week, milliseconds, microseconds */
					case 'year':
						return 'date_format('.$this->fieldOrStr($p[1]).', "%Y-01-01 00:00:00")'; break;
					case 'month':
						return 'date_format('.$this->fieldOrStr($p[1]).', "%Y-%m-01 00:00:00")'; break;
					case 'day':
						return 'date_format('.$this->fieldOrStr($p[1]).', "%Y-%m-%d 00:00:00")'; break;
					case 'hour':
						return 'date_format('.$this->fieldOrStr($p[1]).', "%Y-%m-%d %H:00:00")'; break;
					case 'minute':
						return 'date_format('.$this->fieldOrStr($p[1]).', "%Y-%m-%d %H:%i:00")'; break;
					case 'second':
						return 'date_format('.$this->fieldOrStr($p[1]).', "%Y-%m-%d %H:%i:%s")'; break;
					default:
						break;
				}
				break;

			case 'minute':
			case 'hour':
			case 'day':
			case 'dayofyear' :
			case 'dayname':
			case 'month':
			case 'monthname':
			case 'second':
			case 'year':
				return Symbols::isNull($p[0])
					? $fn.'(localtimestamp())'
					: false;
				break;

			case 'week':
				return Symbols::isNull($p[0])
					? $fn.'(localtimestamp(), 1)' //second param ensures return of ISO week
					: $fn.'('.$this->fieldOrStr($p[0]).', 1)';
				break;

			case 'weekday':	
				return Symbols::isNull($p[0])
					? $fn.'(localtimestamp()) +1' //mysql weekdays goes from 0=monday to sunday=6, +1 for iso weekday
					: $fn.'('.$this->fieldOrStr($p[0]).') +1';
				break;

			case 'sign': 
				return isset($p[0]) && (is_numeric($p[0]) || Symbols::isField($p[0])) 
					? false 
					: 'forcerror()';
				break;

			/*
				catch null or illegal string
				MySQL fails (correctly, perhaps) when the passed values are illegal
				while other DBMS'es in the below cases just return "", 0 etc
			*/
			case 'reverse':
				$v = Symbols::isNull($p[0]) ? '""' : $this->fieldOrStr($p[0]);
				return 'reverse('.$v.')';
				break;

			case 'ascii':
				$v = Symbols::isNull($p[0]) ? '""' : $this->fieldOrStr($p[0]);
				return 'ascii('.$v.')';
				break;

			case 'char':
				//simply skip, , ("" as name) is as good as (char() as name)
				if (Symbols::isNull($p[0])) {
					return '""'; 
					break;
				}				
				return false;
				break;

			default:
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

}

?>

<?php
/**
 * PostgreSQL DbProvider for Crudder
 * @copyright Copyright (c) 2019- david konrad, davidkonrad at gmail com
 * @license Licensed under the MIT License; see LICENSE.md
 */

error_reporting(E_ALL); 
ini_set('display_errors', '1');

/*
class DbAbstract {
}
*/

class DbProvider extends DbAbstract {
	//private $pdo;
	private $last_affected;
	protected $quote_char = '';

	public function __construct() { 
		parent::__construct();

		//set PostgreSQL default port 5432 if not set in $local or $server
		if (!isset($this->port)) $this->port = 5432;

		try {
			$pg = "pgsql:host={$this->hostname};port={$this->port};dbname={$this->database};user={$this->username};password={$this->password}";
			//if (isset($this->charset)) $pg.= ";options=\'--client_encoding=".$this->charset;
			$this->pdo = new PDO($pg);
			$this->pdo->exec('set names '.$this->charset);
			//$this->pdo->exec('set names '.$this->charset);
			//new PDO('pgsql:host=' .  $db_host . ';dbname=' . $db_name . ';options=\'--client_encoding=UTF8\'', $db_username, $db_password, array(PDO::ATTR_PERSISTENT => true));

		//SET client_encoding = 'UTF8';
		//Ad DSN charset, I've got error invalid connection option "charset". Should be 'options=\'--client_encoding' . $params['charset'] see doctrine-project.org/jira/browse/DBAL-567 – xmedeko May 14 '14 at 12:07 
			//13, '!first_name': 'John' }
     // {"error":"SQLSTATE[08006] [7] FATAL:  invalid command-line argument for server process: '--client_encoding=utf8\nHINT:  Try


			/*
				If you get no output, and no error messages:
				$this->pdo->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION );
			*/
			$this->pdo->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION );

			//set db_quote_char
			$this->db_quote_char = $this->s('')[0];

			$this->pdo->exec("CREATE OR REPLACE FUNCTION crudder_char(VARIADIC int[])
				RETURNS text AS $$
				SELECT array_to_string(ARRAY(SELECT chr(unnest($1))),'')
				$$ LANGUAGE sql;
			");

			$this->pdo->exec("CREATE OR REPLACE FUNCTION find_in_set(str text, strlist text)
				RETURNS int AS $$
				SELECT i
					FROM generate_subscripts(string_to_array($2,','),1) g(i)
					WHERE (string_to_array($2, ','))[i] = $1
					UNION ALL
					SELECT 0
					LIMIT 1
				$$ LANGUAGE sql STRICT;
			");

		} catch(PDOException $e) {
			if ($this->LOG_ERR) Log::err($e->getMessage());
			return array('error' => $e->getMessage());
		}
	}

	protected function desc_db() {
		$res = json_decode( $this->queryJSON('select schemaname, relname, n_live_tup from pg_stat_user_tables') );
		$ret = array();
		if (isset($res->error)) {
			return json_encode( array('describeError' => $res->error) );
		}
		foreach($res as $r) {
			$ret[] = array(
				'name' => $r->relname,
				'rowcount' => $r->n_live_tup 
			);
		}
		return json_encode($ret);
	}

	protected function desc($table) {
		$SQL = <<<SQL
		  select 
        column_name as name,
				data_type as type,
				is_nullable as null,
				column_default as default
			from 
				INFORMATION_SCHEMA.COLUMNS 
			where 
				table_name = '$table'
SQL;
		return $this->queryJSON($SQL);
	}

	protected function query($SQL) {
		if ($this->LOG_QUERY) Log::query($SQL);
		try {
			$result = $this->pdo->query($SQL);
			if (is_object($result)) $this->last_affected = $result->rowCount();
			return $result;
		} catch(PDOException $e) {
			if ($this->LOG_ERR) Log::err($e->getMessage());
			return array('error' => $e->getMessage());
		}
	}

	protected function exec($SQL) {
		$SQL = Symbols::crlf($SQL);
		if ($this->LOG_QUERY) Log::query($SQL);
		try {
			$result = $this->pdo->query($SQL);
			$this->last_affected = is_object($result) ? $result->rowCount() : -1;
			return null;
		} catch(PDOException $e) {
			if ($this->LOG_ERR) Log::err($e->getMessage());
			return array('error' => $e->getMessage());
		}
	}

	protected function nativeAlias($fn) {
		$fn = strtolower(substr($fn, 0, -2));
		switch ($fn) {
			case 'curdate' :
				return 'CURRENT_DATE';
				break;

			case 'curtime' :
				return 'CURRENT_TIME';
				break;

			default: 
				return $fn.'()';
				break;
		}
	}			

	protected function fnAlias($fn, $p = array()) {
		switch ($fn) {
			case 'curdate':
				return 'current_date';
				break;

			case 'curtime':
				return 'current_time';
				break;

			case 'unix_timestamp':
				return Symbols::isNull($p[0])
					//https://dba.stackexchange.com/questions/2796/how-do-i-get-the-current-unix-timestamp-from-postgresql
					//? "(extract(epoch from now()::timestamptz::timestamp::timestamptz))"
					? "(extract(epoch from now()::timestamptz))" 
					: "(extract(epoch from ".$this->fieldOrStr($p[0])."::timestamp))";
				break;

			case 'rand':
				return 'random()';
				break;

			case 'char':
/*
				if (Symbols::isNull($p[0])) return "''";
				if ($this->isField($p[0])) return 'chr('.$this->fieldOrstr($p[0]).')';
				return 'chr('.implode(',', $p).')';
				break;
*/
				if (Symbols::isNull($p[0])) return "''";
				if ($this->isField($p[0])) return "crudder_char(".$this->fieldOrstr($p[0]).")";
				return "crudder_char(".implode(',', $p).")";
				break;

			case 'group_concat' :
				if (Symbols::isNull($p[0])) return false;
				if (count($p) === 1) return "string_agg(distinct ".$this->fieldOrStr($p[0])."::text, ',')";	
				return "string_agg(distinct ".$this->fieldOrStr($p[0])."::text, ".$this->fieldOrStr($p[1]).")";
				break;

/*
			case 'find_in_set':
				//return $this->fieldOrStr($p[0])."::text = array_position(string_to_array(".$this->s($p[1]).", ','), ".$this->s($p[0]).")";
				return "array_position(string_to_array(".$this->s($p[1]).", ','), ".$this->fieldOrStr($p[0]).")";
				break;
*/
			case 'date_format':
				return 'to_char('.$this->fieldOrStr($p[0]).'::date,'.$this->s($p[1]).')::text';
				break;

			case 'date':
				return "to_char(".$this->fieldOrStr($p[0])."::date,'YYYY-MM-DD')::text";
				break;

			case 'minute':
			case 'hour':
				return Symbols::isNull($p[0])
					? "extract(".$fn." from current_time)"
					: "extract(".$fn." from timestamp ".$this->fieldOrStr($p[0]).")";
				break;

			case 'day':
			case 'week':
			case 'month':
			case 'year':
				return Symbols::isNull($p[0])
					? "extract(".$fn." from current_date)"
					: "extract(".$fn." from ".$this->fieldOrStr($p[0])."::date)";
				break;

			case 'weekday':
				return Symbols::isNull($p[0])
					? "extract(isodow from current_date)"
					: "extract(isodow from ".$this->fieldOrStr($p[0])."::date)";
				break;

			case 'monthname':
				if (Symbols::isNull($p[0])) return "to_char(current_date, 'FMMonth')";
				if ($this->isField($p[0])) return "to_char(".$this->fieldOrStr($p[0])."::date, 'FMMonth')";
				$t = strtotime($p[0]);
				return $t !== false ? "to_char(".$this->fieldOrStr($p[0])."::date, 'FMMonth')" : 'null';
				break;

			case 'dayname':
			if (Symbols::isNull($p[0])) return "to_char(current_date, 'FMDay')";
				if ($this->isField($p[0])) return "to_char(".$this->fieldOrStr($p[0])."::date, 'FMDay')";
				$t = strtotime($p[0]);
				return $t !== false ? "to_char(".$this->fieldOrStr($p[0])."::date, 'FMDay')" : 'null';
				break;

			case 'datediff':
				return '(select '.$this->fieldOrStr($p[0]).'::date - '.$this->fieldOrStr($p[1]).'::date)';
				break;

			case 'count':
				return '(select count('.$this->fieldOrStr($p[0]).') from '.$this->table.')';
				break;

			case 'json_extract':
				return '('.$this->fieldOrStr($p[0]).'::json->>'.$this->s($p[1]).')';
				break;

			case 'json_array':
				$params = '';
				foreach ($p as $v) {
					if ($params !== '') $params .= ',';
						$params .= $this->fieldOrStr($v);
					}
				return "json_array_elements(".$params.")";
				break;

			case 'truncate':
				if (Symbols::isNull($p[0])) return 'trunc()';
				$v = Symbols::isNull($p[1]) ? '' : ','.$p[1];
				return 'trunc('.$this->fieldOrStr($p[0]).$v.')';
				break;

			case 'instr':
				return 'position('.$this->s($p[1]).' in '.$this->fieldOrStr($p[0]).')';
				break;

			case 'avg':
				return '(select avg('.$this->fieldOrStr($p[0]).') from '.$this->table.')';
				break;

			case 'mod':
				return 'mod('.$this->fieldOrStr($p[0]).','.$p[1].')'; 
				break;

			case 'strcmp':
				return '('.$this->fieldOrStr($p[0]).' !~ '.$this->fieldOrStr($p[1]).')::int'; 
				break;

			/*
				catch null or illegal string
				PostgreSQL fails (correctly, perhaps) when the passed values are illegal
				while other DBMS'es in the below cases just return "", 0 etc
			*/
			case 'floor':
			case 'round':
				if (Symbols::isNull($p[0])) return $fn."(0)";
				if (!Symbols::isField($p[0]) && !is_numeric($p[0])) return $fn."(0)";
				return false;
				break;
			case 'reverse':
				//just return "" as field
				if (Symbols::isNull($p[0])) return "''";
				return false;
				break;
			case 'ascii':
				//just return "0" as field
				if (Symbols::isNull($p[0])) return '0';
				return false;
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

			case 'notLike':
				return $field.'::text not like '.$this->s($value);
				break;

			case 'regexp':
				//return $this->fieldOrStr($field).' ~ '.$this->s($value);
				return $field.' ~ '.$this->s($value);
				break;

		}	
		return false;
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

	protected function error() {
		$err = $this->pdo->errorInfo();
		$err = ($err && is_array($err) && $err[0] != '00000') ? implode(';', $err) : false;
		return $err;
	}

	protected function affected($args = null) {
		return $this->last_affected;
	}

	protected function lastInsertId($args = null) {
		try {
			return $this->pdo->lastInsertId($args);
		} catch(PDOException $e) {
			if ($this->LOG_ERR) Log::err($e->getMessage());
			return array('error' => $e->getMessage());
		}
	}

	protected function queryJSON($SQL) {
		$result = $this->query($SQL);

		if (!$result instanceof PDOStatement) {
			return json_encode($result);
		}

		$return = array();
		while ($row = $result->fetch(PDO::FETCH_ASSOC)) {
			$return[] = $row;
		}

		return json_encode($return);
	}

}

?>

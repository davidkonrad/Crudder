<?php
/**
 * Crudder database abstraction
 *
 * (c) 2019- David Konrad, <davidkonrad at gmail com>
 * @license Licensed under the MIT License; see LICENSE.md
 *
 */

include dirname(__FILE__).'/settings.php';

abstract class DbAbstract {
	protected $database;
	protected $hostname;
	protected $port;
	protected $username;
	protected $password;
	protected $charset = 'utf8';
	protected $quote_char = '`';
	protected $db_quote_char = '';
	protected $insert_return_records = false;
	protected $LOG_QUERY = false;
	protected $LOG_ERR = false;
	protected $pdo = null;
	protected $last_affected = null;

	//dynamic properties deprecated from PHP 8.2
	protected $token;
	protected $collate;
	protected $useUnicode;
	//

	abstract protected function desc_db();											//describe database tables
	abstract protected function desc($table);										//describe a table
	abstract protected function s($s);													//escape a string
	abstract protected function error();												//return errorinfo
	abstract protected function affected($args = null);					//return affected rows
	abstract protected function lastInsertId($args = null);			//return last insert Id
	abstract protected function fnAlias($fn, $p = array()); 		//return function alias
	abstract protected function nativeAlias($fn);								//return native function alias
	abstract protected function exprAlias($expr, $field, $value); //return expr alias

	public function __construct() {
		global $local, $server, $collate, $charset, $LOG_QUERY, $LOG_ERR, $useUnicode, $insert_return_records;

		$target = $this->isLocalhost() ? $local : $server;
		if (isset($target['port'])) $this->port = $target['port'];
		$this->hostname = isset($target['hostname']) ? $target['hostname'] : 'localhost';
		if (isset($target['database'])) $this->database = $target['database'];
		if (isset($target['username'])) $this->username = $target['username'];
		if (isset($target['password'])) $this->password = $target['password'];

		$this->charset = isset($target['charset']) ? $target['charset'] : 'utf8';
		$this->collate = isset($collate) ? ' COLLATE '.$collate : '';
		$this->LOG_QUERY = $LOG_QUERY;
		$this->LOG_ERR = $LOG_ERR;
		$this->insert_return_records = isset($insert_return_records) ? $insert_return_records : false;
		$this->useUnicode = isset($useUnicode) ? $useUnicode : null;

		Log::debug('records '.$this->insert_return_records);


	}

	protected function isLocalhost() {
		$host = isset($_SERVER["SERVER_ADDR"]) ? $_SERVER["SERVER_ADDR"] : true; 
		if (($host=='127.0.0.1') || ($host=='::1')) {
			return true;
		} else {
			return false;
		}
	}
	protected function quote_char($s) {
		return $this->quote_char.$s.$this->quote_char;
	}
	protected function un_quote_char($s) {
		$s = ltrim($s, $this->quote_char);
		$s = rtrim($s, $this->quote_char);
		return $s;
	}

	protected function exec($SQL) {
		if ($this->LOG_QUERY) Log::query($SQL);
		try {
			$result = $this->pdo->query($SQL);
			Log::debug($result);
			$this->last_affected = is_object($result) ? $result->rowCount() : -1;
		} catch(Exception $e) {
			if ($this->LOG_ERR) Log::err($e->getMessage());
			return array('error' => $e->getMessage());
		}
	}

	protected function query($SQL) {
		if ($this->LOG_QUERY) Log::query($SQL);
		try {
			$result = $this->pdo->query($SQL);
			if (is_object($result)) $this->last_affected = $result->rowCount();
			return $result;
		} catch(Exception $e) {
			if ($this->LOG_ERR) Log::err($e->getMessage());
			return array(array('error' => $e->getMessage()));
		}
	}

	protected function queryArray($SQL) {
		$result = $this->query($SQL);
		if (!$result instanceof PDOStatement) {
			return json_encode($result);
		}
		$return = array();
		while ($row = $result->fetch(PDO::FETCH_ASSOC)) {
			$return[] = $row;
		}
		return $return;
	}

	protected function queryClass($SQL) {
		$return = $this->queryArray($SQL);
		return is_array($return) ? json_decode(json_encode($return)) : $return;
	}

	protected function queryJSON($SQL) {
		$return = $this->queryArray($SQL);
		return is_array($return) ? json_encode($return) : $return;
	}

	protected function queryObject($SQL) {
		$return = $this->queryArray($SQL);
		return is_array($return) ? (object) $return : $return;
	}

}

/**
 * A small log
 *
 */
 
class Log {
	static private function ts() {
		return date('y:m:d h:i:s', time())."\t";
	}
	static private function f($s) {
		if (is_string($s)) return $s;
		return json_encode($s);
	}
	static public function query($s) {
		file_put_contents( dirname(__FILE__).'/log/query.log', self::ts().$s."\n", FILE_APPEND | LOCK_EX);		
	}
	static public function err($s) {
		file_put_contents( dirname(__FILE__).'/log/error.log', self::ts().$s."\n", FILE_APPEND | LOCK_EX);		
	}
	//use $this->debug('foo') in Db_*, Prepared or crudder to output developer info
	static public function debug($s) {
		file_put_contents( dirname(__FILE__).'/log/debug.txt', self::f($s)."\n", FILE_APPEND | LOCK_EX);		
	}

}

/**
 * Include DbProvider
 *
 */

define('PROVIDER_ERR', '$db_provider not set or not set properly');

if (!isset($db_provider)) {
	die( json_encode( array('error' => PROVIDER_ERR)) );
}

switch ($db_provider) {
	case 'mysql': 
	case 'mariadb':
		include 'provider/Db_mysql.php';
		break;
	case 'sqlite': 
		include 'provider/Db_sqlite.php';
		break;
	case 'postgre': 
	case 'postgresql': 
		include 'provider/Db_postgresql.php';
		break;
	default:
		die( json_encode( array('error' => PROVIDER_ERR)) );
		break;
}	

/*
//$conn = new PDO('odbc:sample', 'db2inst1', 'ibmdb2');
$attributes = array(
    "AUTOCOMMIT", "ERRMODE", "CASE", "CLIENT_VERSION", "CONNECTION_STATUS",
    "ORACLE_NULLS", "PERSISTENT", "PREFETCH", "SERVER_INFO", "SERVER_VERSION",
    "TIMEOUT"
);

foreach ($attributes as $val) {
    //echo "PDO::ATTR_$val: ";
    //echo $conn->getAttribute(constant("PDO::ATTR_$val")) . "\n";
//	Log::debug('PDO::ATTR_'.$val.': '.$this->pdo->getAttribute(constant('PDO::ATTR_'.$val)));
	//Log::debug('PDO::ATTR_'.$val.': '.$this->pdo->getAttribute('PDO::ATTR_'.$val));
	Log::debug($val);
}
*/

?>

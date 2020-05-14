<?php
/**
 * crudder
 * @copyright Copyright (c) 2019-  D.Konrad, davidkonrad at gmail com
 * @license Licensed under the MIT License; see LICENSE
 */

header('Access-Control-Allow-Origin: *');

error_reporting(E_ALL);

include dirname(__FILE__).'/Symbols.php';
include dirname(__FILE__).'/Db.php'; 
include dirname(__FILE__).'/Prepared.php';

class Crudder extends DbProvider {
	use Prepared;

	public function __construct($array) {
		$err = parent::__construct();

		if (isset($err)) {
			echo json_encode($err);
			return;
		}
		
		if ($_SERVER['HTTP_ACCEPT'] !== 'application/json, text/plain, */*') {
			echo json_encode( array('error' => 'restricted') );
			return;
		}

		$this->table = isset($array['__table']) ? $this->quote_char($array['__table']) : false;
		$this->action = isset($array['__action']) ? $array['__action'] : false;
		$this->token = isset($array['__token']) ? $array['__token'] : false;
		$this->crypt = isset($array['__crypt']) ? $array['__crypt'] : false;
		$this->primary = isset($array['__primary']) ? $array['__primary'] : 'id';
		$this->join = isset($array['__join']) ? $array['__join'] : false;

		unset($array['__table']);
		unset($array['__action']);
		unset($array['__token']);
		unset($array['__crypt']);
		unset($array['__primary']);
		unset($array['__join']);

		unset($array['_']); //jQuery cache bs

		$this->where = Symbols::$_where;
		$this->process($array);
	}

	private function process($array) {
		switch ($this->action) {
			case 'insert' :
				$this->insert($array);
				break;

			case 'get' :
				$this->get($array);
				break;

			case 'delete' :
				$this->delete($array);
				break;

			case 'update' :
				$this->update($array);
				break;

			case 'init' :
				$this->init();
				break;

			case 'prepared' :
				$this->prepared($array);
				break;

			case 'describe' :
				$this->describe();
				break;

			case 'count' :
				$this->get($array, true);
				break;

			default:
				echo $this->err('Not recognizeable "'.$this->action.'"', 'bad request');
				break;
		}
	}

	private function unQuote($s) {
		$s = ltrim($s, "'");
		$s = rtrim($s, "'");
		return $s;
	}

	private function is_json($string) {
		json_decode($string);
		return (json_last_error() == JSON_ERROR_NONE);
	}

	private function toArray($s) {
		$arr = explode(',', $s);
		$r = '';
		foreach ($arr as $a) {
			if ($r != '') $r .= ',';
			$r .= $this->s($a) .$this->collate;
		}
		return '('.$r.')';
	}

	private function getArray($s) {
		$a = explode(',', $s);
		if (count($a)<=1) $a[] = 'undefined';
		return $a;
	}

	private function sanitizeKey($key) {
		if (strpos($key, '&dot;') != false) {
			$key = str_replace('&dot;', '.', $key);
		}
		return $key;
	}

	/**
		Try to test if a condition (where clause) is all positive, i.e. "..where 1=1", "..where true" and so on.  
		only used by delete as an attempt to prevent "delete from table" by accident (or evil purpose) 
	**/
	private function testCondition($expr) {
		try {
			$expr = str_replace('=', '==', $expr);
			$expr = str_replace($this->db_quote_char, '', $expr);
			return @eval('return '.$expr.';');
		} catch (Exception $e) {
			return false;
		}
	}

	private function operator($key, $value) {
		foreach (Symbols::operators() as $type => $delims) {
			if ($key[0] === $delims[0] && $key[strlen($key)-1] === $delims[1]) {
				$field = substr($key, 1, -1);
				switch ($type) {
					case 'eq':
						return $field.' = '.$this->s($value);
						break;

					case 'not':
						$alias = $this->exprAlias($type, $field, $value);
						if ($alias) return $alias;
						$v = Symbols::isNull($value) ? Symbols::$NULL : $this->s($value);
						return $field.' <> '.$v;
						break;

					case 'like':
						return $field.' like '.$this->s($value);
						break;

					case 'notLike':
						$alias = $this->exprAlias($type, $field, $value);
						return $alias ? $alias : $field.' not like '.$this->s($value);
						break;

					case 'gte':
						return $field.' >= '.$this->s($value);
						break;

					case 'gt':
						return $field.' > '.$this->s($value);
						break;

					case 'lte':
						return $field.' <= '.$this->s($value);
						break;

					case 'lt':
						return $field.' < '.$this->s($value);
						break;

					case 'regexp':
						$alias = $this->exprAlias($type, $field, $value);
						return $alias === false
							? $field.' regexp '.$this->s($value)
							: $alias;
						break;

					case 'between':
						$v = $this->getArray($value);
						return $field.' between '.$this->s($v[0]).$this->collate.' and '.$this->s($v[1]).$this->collate;
						break;

					case 'notBetween':
						$v = $this->getArray($value);
						return $field.' not between '.$this->s($v[0]).$this->collate.' and '.$this->s($v[1]).$this->collate;
						break;

					case 'in':
						$v = $this->toArray($value, $this->collate);
						return $field.' in '.$v;
						break;

					case 'notIn':
						$v = $this->toArray($value, $this->collate);
						return $field.' not in '.$v;
						break;

					case 'is':
						return $field.' is '.$value;
						break;

					case 'isNot':
						return $field.' is not '.$value;
						break;

				}
			}
		}
		return false;
	}

	private function getJoinParams() {
		$joins = false;
		if ($this->join) {
			$joins = array();
			$pattern = "/(\^.*\d+:=)/";
			$ljs = preg_split($pattern, $this->join, -1, PREG_SPLIT_NO_EMPTY | PREG_SPLIT_DELIM_CAPTURE);
			$x = '';
			foreach($ljs as $lj) {
				if ($lj[0] == '^') {
					$class = new StdClass();
					$class->id = str_replace(array('^', ':', '='), '', $lj );
				} else {
					$params = explode(':=', $lj);
					foreach($params as $p) {
						$kv = explode('=:', $p);
						Log::debug('join field');
						Log::debug($kv);
						$x.='<'.$kv[0].' '.$kv[1].'>';
						if ($kv[0] == 't') $class->table = $kv[1];
						if ($kv[0] == 'o') $class->on = explode(',', $kv[1]);
						if ($kv[0] == 'f') $class->fields = $this->getFields($kv[1]); //$kv[1];
					}

					if (!isset($class->fields)) {
						$class->fields = ', '.$class->id.'.*';
					} else {
						Log::debug('fields:');
						Log::debug($class->fields);

						//$f = explode(',', $class->fields);
						$class->fields = ', '.$class->id.'.'.implode(', '.$class->id.'.', $class->fields);
					}

/*
					if (isset($class->fields)) {
						$f = explode(',', $class->fields);
						$class->fields = ', '.$class->id.'.'.implode(', '.$class->id.'.', $f);
					} else {
						$class->fields = ', '.$class->id.'.*';
					}
*/
					$type = preg_replace('/\d+/', '', $class->id);
					$j = Symbols::joinType($type);
					$class->SQL = "\n".$j.' '.$class->table.' as '.$class->id.' on main.'.$class->on[1].'='.$class->id.'.'.$class->on[0].'  ';
					$joins[] = $class;
				}
			}
			//Log::debug($joins);
		}
		return $joins;
	}

	private function getWhereParams($array) {
		$r = '';
		foreach ($array as $key => $value) {
			$match = false;
			$value = utf8_decode($value);
			$key = $this->sanitizeKey($key);
			if (substr($key, 0, 1) == $this->where) {
				$alias = substr($key, 1);
				$test = explode(Symbols::$clauseSep, $value);
				// is it a func expr?
				if (count($test) === 3) {
					$func = $this->matchField($test[0]);
					$func = str_replace(' as '.$this->quote_char($alias), '', $func);
					$expr = $this->operator($test[1], $test[2]);
					$expr = str_replace($alias, '', $expr);
					if ($r !='') $r.= ' and '; 
					$r .= $func.$expr;
				} else {
					//it is a key=value pair
					if ($r !='') $r.=' and '; 
					$key = substr($key, 1);
					$match = $this->operator($key, $value);
					if ($match === false) {
						$r.= $key.$this->collate.'='.$this->s($value);
					} else {
						$r.= $match;
					}
				}
			}
		}
		return $r;
	}

	private function arrayFilter($array, $filter = array()) {
		$r = array();
		foreach ($array as $key => $value) {
			if (!in_array($key[0], $filter)) {
				$r[$key] = $value;
			}
		}
		return $r;
	}

	private function getParams($array) {
		$r = '';

		foreach ($array as $key => $value) {
			$match = false;
			$value = utf8_decode($value);
			$key = $this->sanitizeKey($key);
			
			$op = array_search($key[0], Symbols::andOrWhere());
			if ($op === 0) {
				if ($r !='') $r.=' and '; 
				$key = substr($key, 1);
			} elseif ($op === 1) {
				if ($r !='') $r.=' or '; 
				$key = substr($key, 1);
			} else {
				if ($r !='') $r.=' and '; 
			}

			$match = $this->operator($key, $value);
			if ($match === false) {
				$r.= $this->quote_char($key).$this->collate.'='.$this->s($value);
			} else {
				$r.= $match;
			}

		}
		return $r;
	}

	protected function isField($param) {
		return isset($param[0]) && $param[0] === Symbols::$fieldIndicator;
	}

	protected function fieldOrStr($param) {
		return $this->isField($param)
			? $this->quote_char(substr($param, 1))
			: $this->s($param);
	}

	private function matchField($field) {
		foreach (Symbols::func() as $func => $delims) {
			if (preg_match('/\\'.$delims[0].'(.*?)\\'.$delims[1].Symbols::$fieldSep.'/', $field, $name)) {
				//$match = true;
				$fieldName = $this->quote_char($name[1]);
				$value = str_replace(Symbols::$fieldParamParamSep, ',', $field);
				$value = explode(Symbols::$fieldSep, $value);	

				switch ($func) {

					case 'distinct':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						$fieldMatch = $this->matchField($v[0]);
						$fieldDef = $fieldMatch === false ? $this->fieldOrStr($v[0]) : $fieldMatch;
						return $fieldMatch === false ? $func.'('.$fieldDef.') as '.$fieldName	: $fieldDef;
						break;

/*
					case 'having':
						$v = explode($this->fieldParamSep, $value[1]);
						$opMatch = $this->operator($v[0]);
						$fieldDef = $fieldMatch === false ? $this->fieldOrStr($v[0]) : $fieldMatch;
						return $fieldMatch === false ? $func.'('.$fieldDef.') as '.$fieldName	: $fieldDef;
						break;
*/

					case 'instr':
					case 'strcmp':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						$alias = $this->fnAlias($func, $v);
						if ($alias !== false) return $alias.' as '.$fieldName;
						return $func.'('.$this->fieldOrStr($v[0]).', '.$this->fieldOrStr($v[1]).') as '.$fieldName;
						break;

					case 'substr':
					case 'date':					
					case 'concat':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						$alias = $this->fnAlias($func, $v);
						if ($alias !== false) return $alias.' as '.$fieldName;
						$params = '';
						foreach ($v as $p) {
							if ($params !== '') $params .= ',';
							$params .= $this->fieldOrStr($p);
						}
						return $func.'('.$params.') as '.$fieldName;
						break;

					case 'lpad':
					case 'rpad':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						if (count($v) !== 3) {
							return '';
							break;
						}
						$alias = $this->fnAlias($func, array($this->fieldOrStr($v[0]), $v[1], $v[2]));
						return $alias === false
							? $func.'('.$this->fieldOrStr($v[0]).', '.$v[1].', '.$this->s($v[2]).') as '.$fieldName
							: $alias.' as '.$fieldName;
						break;

					case 'replace':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						return 'replace('.$this->fieldOrStr($v[0]).', '
														 .$this->fieldOrStr($v[1]).', '
														 .$this->fieldOrStr($v[2]).') as '.$fieldName;
						break;

					case 'round':
					case 'date_format':
					case 'datediff':
					case 'mod':
					case 'trim': 
					case 'ltrim':
					case 'rtrim':
					case 'left':
					case 'right':
					case 'power':
					case 'sqrt':
					case 'truncate':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						$alias = $this->fnAlias($func, $v);
						if ($alias !== false) return $alias.' as '.$fieldName;
						$param = isset($v[1]) 
							? !Symbols::isEmpty($v[1]) ? ', '.$this->s($v[1]) : ''
							: '';
						return $func.'('.$this->fieldOrStr($v[0]).$param.') as '.$fieldName;
						break;

					case 'length':
					case 'char_length':
					case 'ascii':
					case 'char':
					case 'upper':
					case 'lower':
					case 'reverse':
					case 'md5':
					case 'abs':
					case 'min':
					case 'max':
					case 'sum':
					case 'floor':
					case 'ceiling':
					case 'avg':
					case 'rand':
					case 'sign':
					case 'curdate':
					case 'curtime':
					case 'minute':
					case 'hour':
					case 'year':
					case 'dayname':
					case 'day':
					case 'month':
					case 'monthname':
					case 'week':
					case 'weekday':
					case 'count':
					case 'now': 
					case 'unix_timestamp':
						$v = explode(Symbols::$fieldParamSep, $value[1]);

						$alias = $this->fnAlias($func, $v);
						if ($alias !== false) return $alias.' as '.$fieldName;

						$param = isset($v[0]) 
							? !Symbols::isEmpty($v[0]) ? $this->fieldOrStr($v[0]) : ''
							: '';

						return $param !== ''
							? $func.'('.$param.') as '.$fieldName
							: $func.'() as '.$fieldName;
						break;
							
					case 'as':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						return $this->fieldOrStr($v[0]).' as '.$fieldName;
						break;

					default :
						break;
				}
			}
		}	
		return false;
	}

	private function getFields($fields) {
		$r = array();
		//Log::debug('getFields');
		//Log::debug($fields);
		$fields = explode(',', $fields);

		foreach ($fields as $field) {
			$match = $this->matchField($field);
			$r[] = $match ? $match : $this->quote_char($field);
		}
		
		//now obsolete
		$ret = array();
		foreach ($r as $it) {
			if (substr($it, 0, 9) === 'distinct(') {
				array_unshift($ret, $it);
			} else {
				$ret[] = $it;
			}
		}

		return $ret;
	}


/**
  * @desc encrypt a response using 
  * 
  * Note that the encryption feature not will work in a localhost:port env
	* since $_SESSION is stored in a different domain than the app
	*
  */
	private function encrypt($s){
		global $secret_token; 
    $salt = openssl_random_pseudo_bytes(256);
    $iv = openssl_random_pseudo_bytes(16);
    //on PHP7 random_bytes() can be used instead of openssl_random_pseudo_bytes()
    //or PHP5x see https://github.com/paragonie/random_compat
    $iterations = 99;  
    $key = hash_pbkdf2("sha512", $secret_token, $salt, $iterations, 64);
    $encrypted_data = openssl_encrypt($s, 'aes-256-cbc', hex2bin($key), OPENSSL_RAW_DATA, $iv);
    $data = array("data" => base64_encode($encrypted_data), "iv" => bin2hex($iv), "salt" => bin2hex($salt));
    return json_encode($data);
	}

	private function init() {
		global $secret_token;
		echo json_encode( array('token' => $secret_token) );
	}

	/**
		* API
		* these functions may be executed by class ancestors 
		* or in functions included in the Prepared trait
		* or any other trait included in class crudder
	 **/

	public static function err($action, $message = '') {
		$err = array(
			'failed' => $action,
			'message' => $message != '' ? $message : 'error'
		);
		echo json_encode($err);
	}

	protected function param($name, $quote = false) {
		if (isset($this->array[$name])) {
			return $quote == true ? $this->s($this->array[$name]) : $this->array[$name];
		}
		return false;
	}	


/**
  * @desc executes a prepared SQL statement
  * @return JSON string, OK or error message
	*/
	public function prepared($array) {
		$func = $this->un_quote_char($this->table);
		if (!method_exists($this, $func)) {
			echo $this->err('prepared', $func.' does not exists');
			return;
		}

		$this->array = $array;
		$this->params = $this->getParams($array);
		$return = call_user_func(array($this, $func));

		//$return can be false, a SQL statement, array or JSON encoded resultset
		if ($return === false) {
			$res = json_encode(array('prepared' => 'OK' ));
		} elseif (is_string($return)) {
			if (!$this->is_json($return)) {
				$res = $this->queryJSON($return);
			} else {
				$res = $return;
			}
		} elseif (is_array($return)) {
			$res = json_encode($return);
		} else {
			$res = json_encode(array('prepared' => 'Unknown result' ));
		}
		if ($this->crypt) {
			$res = $this->encrypt($res);
		}

		echo $res;
	}

	public function describe() {
		$desc = $this->desc($this->table);
		$err = $this->error();
		if ($err !== false) {
			echo json_encode( array('describeError' => $this->error() ));
			return;
		}
		echo $desc === '[]' ? json_encode( array('describeError' => 'Empty result set')) : $desc;
	}

/**
  * @desc executes a DELETE based on params in $array
  * @param array $array
  * @return JSON string, OK or error message
	*/
	public function delete($array) {
		$where = $this->getWhereParams($array);
		$id = isset($array['id']) ? $array['id'] : false;

		if ($where === '' && $id === false) {
			$this->err('deleteError', 'An id or a where section must be specified.');
			return;
		}
		if ($this->testCondition($where)) {
			$this->err('deleteError', 'Aborted: "'.str_replace('"', '', $where).'" would delete all rows.');
			return;
		}
		
		$params = $this->arrayFilter($array, Symbols::andOrWhere());
		$params = $this->getParams($params);
		if ($params !== '') {
			$params = ' where '.$params;
			if ($where !== '') $params.= ' and '.$where;
		} elseif ($where !== '') {
			$params = ' where '.$where;
		}
		$SQL = 'delete from '.$this->table.$params;

		$error = $this->exec($SQL);

		if ($error) {
			echo $this->err('deleteError', $error['error']);
		} else {
			echo json_encode(array('recordsDeleted' => $this->affected() ));
		}
	}


/**
  * @desc executes a INSERT based on params in $array
  * @param array $array
  * @return JSON string
	*/
	public function insert($array) {
		$keys = array_keys($array);

		foreach($keys as &$key) {
			$key = $this->quote_char($key);
		}

		$keys = ' (' . implode(',', $keys).')';

		$v = array_values($array);
		$insertValues = '';
		foreach($v as $value) {
			if ($insertValues != '') $insertValues .= ', ';
			$insertValues .= strtolower($value) === 'null' ? 'NULL' : $this->s($value);
		}
		$insertValues = ' values ('. $insertValues. ')';

		$SQL = 'insert into '.$this->table.$keys.$insertValues;

		$error = $this->exec($SQL);
		$id = $this->lastInsertId( $this->table.'_'.$this->primary.'_seq' );
	
		if ($error) {
			echo json_encode($error);
		} elseif (!$id) {
			$this->err('insertError', $this->error() );
		} else {
			echo !$this->insert_return_records
				? json_encode( array( 'insertRecord' => $id ))
				: $this->queryJSON('select * from '.$this->table.' where '.$this->primary.' = '.$id );
		}
	}


/**
  * @desc executes an UPDATE based on params in $array
  * @param array $array
  * @return JSON string. The inserted record, if any. 
	*/
	public function update($array) {
		Log::debug('$array XXXX');
		Log::debug($array);

		$where = $this->getWhereParams($array);
		$id = isset($array['id']) ? $array['id'] : false;
		if ($where == '' && $id == false) {
			$this->err('updateError', 'An id or a where section must be specified.');
			return;
		}

		unset($array['id']);

		$updateArray = $this->arrayFilter($array, Symbols::andOrWhere());

/*
		Log::debug('$array');
		Log::debug($array);
*/
		$set = array();		
		foreach ($updateArray as $key => $value) {
			$match = $this->matchField($key.Symbols::$fieldSep.$value);
			if ($match !== false) {
				//Log::debug('field : '.$match);
				$match = explode(' as ', $match);
				$match = $match[1].'='.$match[0];
				//Log::debug('field2 : '.$match);
				$set[] = $match;
			} else {
				$set[] = $this->quote_char($key).'='.$this->s($value);
			}
			//$r[] = $match ? $match : $this->quote_char($field);
		}
		Log::debug('SET : '.implode(',', $set));
		$update = implode(',', $set);
		//
		//$string = substr($string, 1, -1);
		//
		//$test = $this->getFields($array);
		//Log::debug($test);
		//Log::debug($updateArray);

		$SQL = 'update '.$this->table.' set ';
		if ($id !== false) {
			$SQL.=$update.' where id='.$id;
		} else {
			$SQL.=$update.' where '.$where;
		}

/* old
		$SQL = 'update '.$this->table.' set ';
		$update = '';
		foreach($updateArray as $key => $value) {
			if ($update != '') $update.=', ';
			$updateValue = in_array(strtolower($value), Symbols::date_func()) || Symbols::isNull($value)
				? Symbols::isNull($value) ? 'null' : $value
				: $this->s($value);

			$update.= $this->quote_char($key).'='. $updateValue;
		}
		if ($id !== false) {
			$SQL.=$update.' where id='.$id;
		} else {
			$SQL.=$update.' where '.$where;
		}
*/


		$error = $this->exec($SQL);

		if ($error) {
			echo json_encode($error);
		} else {		
			echo json_encode(array('recordsUpdated' => $this->affected() ));		
		}
	}

/**
  * @desc executes a SELECT based on params in $array
  * If no params is set, the entire dataset is retrieved
  * @param array $array
  * @return JSON string
	*/
	public function get($array, $count = false) {
		$where = $this->getWhereParams($array);
		$limit = '';
		$offset = '';
		$orderBy = '';
		$having = '';
		$joins = $this->getJoinParams();

		if (isset($array['__limit'])) {
			$limit = ' limit '.$array['__limit'];
			unset($array['__limit']);
		}
		if (isset($array['__offset'])) {
			$offset = ' offset '.$array['__offset'];
			unset($array['__offset']);
		}
		if (isset($array['__orderBy'])) {
			$orderBy = ' order by '.$array['__orderBy'];
			unset($array['__orderBy']);
		}
		if (isset($array['__groupBy'])) {
			$groupBy = ' group by '.$array['__groupBy'];
			unset($array['__groupBy']);
		}

/*
		if (isset($array['__having'])) {
			$clause = explode('||', urldecode($array['__having']));
			$params = $this->getParams($clause);
			file_put_contents('debug.txt', 'HAVING: '.$params."\n", FILE_APPEND | LOCK_EX);		
			if ($params !== '') $having = 'having '.$params;
			unset($array['__having']);
		}
*/

		if ($count == false) {
			if (isset($array['__fields'])) {
				$fields = $array['__fields'];
				unset($array['__fields']);		
				if ($joins) {
					$fa = $this->getFields($fields);
					$fields = '';
					foreach($fa as $f) {
						if ($fields !== '') $fields .=', ';
						$fields .= strpos($f, '(') === false ? 'main.'.$f : $f;
					}
				} else {
					$fields = implode(',', $this->getFields($fields));
					//Log::debug('No join fields');
					//Log::debug($fields);
				}
			} else {
				$fields = !!$joins ? 'main.*' : '*';
			}
		} else {
			unset($array['__fields']);
			$fields = 'count(*) as '.$this->quote_char('count');
		}

		$params = $this->getParams( $this->arrayFilter($array, array($this->where)) );
		if ($where !== '') {
			if ($params !== '') $params .= ' and ';
			$params .= $where;
		}
		
		//-------------------
		if (!$joins) {
			if ($params != '') {
				$params = ' where '.$params;
				$SQL = 'select '.$fields.' from '.$this->table.$params;
			} else {
				$SQL = 'select '.$fields.' from '.$this->table;
			}
		} else {
			$SQL = 'select '.$fields;
			$SQL_join = '';
			foreach($joins as $j) {
				$SQL.= $j->fields;
				$SQL_join .= $j->SQL;
			}
			$SQL.=' from '.$this->table.' as main ';
			$SQL.= $SQL_join;
			if ($params != '') $SQL.= ' where '.$params;
		}
		//--------------

		if (isset($groupBy)) {
			$SQL .= $groupBy;
		}

		if ($count == false) {
			$SQL .= $orderBy;
			$SQL .= $limit.$offset;
		}
	
		$result = $this->queryJSON($SQL);
		if (is_array($result)) {
			echo json_encode($result);
		} else {
			if ($this->crypt) {
				$result = $this->encrypt($result);
			}
			echo is_string($result) ? $result : json_encode($result);
		}
	}
	
}

$params = (isset($_GET) && count($_GET)>0) ? $_GET : $_POST;
$run = new Crudder($params);

?>

<?php
/*
 * Crudder
 * (c) 2019- David Konrad <davidkonrad at gmail com>
 * Licensed under the MIT License; see LICENSE
**/

/* Uncomment if you need it */
//header('Access-Control-Allow-Origin: *');

/* Comment out if you not need it */
error_reporting(E_ALL);
ini_set('display_errors', '1');

include dirname(__FILE__).'/provider/Symbols.php';
include dirname(__FILE__).'/Db.php'; 
include dirname(__FILE__).'/Prepared.php';

class Crudder extends DbProvider {
	use Prepared;

	/* dynamic properties deprecated from PHP 8.2 */
	protected $table;
	private $action;
	private $primary;
	private $join;
	private $distinct;
	private $TABLE_PREFIX;
	private $where;
	private $array;
	private $params;
	//
	private $debug_sql;

	public function __construct($array) {
		$err = parent::__construct();

		if (isset($err)) {
			echo json_encode($err);
			return;
		}
		
		if (!isset($_SERVER['HTTP_ACCEPT']) || $_SERVER['HTTP_ACCEPT'] !== 'application/json, text/plain, application/crudder') {
			echo json_encode( array('error' => 'restricted') );
			return;
		}

		$this->table = isset($array['__table']) ? $this->quote_char($array['__table']) : false;
		$this->action = isset($array['__action']) ? $array['__action'] : false;
		$this->primary = isset($array['__primary']) ? $array['__primary'] : 'id';
		$this->join = isset($array['__join']) ? $array['__join'] : false;
		$this->distinct = isset($array['__distinct']) ? $array['__distinct'] : false;
		$this->debug_sql = isset($array['__debug_sql']) ? true : false;

		unset($array['__table']);
		unset($array['__action']);
		unset($array['__primary']);
		unset($array['__join']);
		unset($array['__distinct']);
		unset($array['__debug_sql']);
		unset($array['_']); 

		$this->TABLE_PREFIX = ''; //!!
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

			case 'prepared' :
				$this->prepared($array);
				break;

			case 'describe' :
				$this->describe();
				break;

			case 'tables' :
				$this->tables();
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

	/* https://www.php.net/variables.external, [open square bracket and ASCII 128-159 are avoided in symbol tables */
	private function sanitizeKey($key) {
		if (strpos($key, '&dot;') != false) {
			$key = str_replace('&dot;', '.', $key);
		}
		return $key;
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

	private function parseJoin($join, &$fieldList) {
		$pattern = "/(\^.*\d+:=)/";
		$parts = preg_split($pattern, $join, -1, PREG_SPLIT_NO_EMPTY | PREG_SPLIT_DELIM_CAPTURE);

		foreach($parts as $part) {
			if ($part[0] === '^') {
				$class = new StdClass();
				$class->id = str_replace(array('^', ':', '='), '', $part );
			} else {
				$params = explode(Symbols::$fieldSep, $part);
				foreach($params as $p) {
					$kv = explode(Symbols::$fieldParamSep, $p);
					if ($kv[0] === 't') $class->table = $kv[1];
					if ($kv[0] === 'o') $class->on = explode(',', $kv[1]);
					if ($kv[0] === 'u') {
						$class->using = array();
						foreach (explode(',', isset($kv[1]) ? $kv[1] : '') as $column) {
							if (!preg_match('/^[a-zA-Z_][a-zA-Z0-9_]*$/D', $column)) {
								throw new InvalidArgumentException('Invalid USING column name');
							}
							$class->using[] = $this->quote_char($column);
						}
					}
					if ($kv[0] === 'f') {
						$fields = str_replace(Symbols::$joinFieldParamSep, '=', $kv[1]); //!!
						$this->TABLE_PREFIX = $class->id.'.';
						$class->fields = $this->getFields( $fields );
						$this->TABLE_PREFIX = '';
					}
				}

				if (!isset($class->fields)) {
					$class->fields = ', '.$class->id.'.*';
				} else {
					$fields = '';
					$prefix = $class->id.'.';
					foreach($class->fields as $field) {
						$fields.= ', ';
						$fields.= strpos($field, $prefix) === false ? $prefix.$field : $field;
						$fs = $this->un_quote_char($field);
						if (!isset($fieldList[$fs])) $fieldList[$fs] = $prefix;
					}
					$class->fields = $fields;
				}

				$type = preg_replace('/\d+/', '', $class->id);
				$j = Symbols::joinType($type);
				$class->SQL = "\n".$j.' '.$class->table.' as '.$class->id;

				if (isset($class->using)) {
					if (isset($class->on) || $type === 'cj') {
						throw new InvalidArgumentException('USING cannot be combined with ON or CROSS JOIN');
					}
					$class->SQL.= ' using ('.implode(', ', $class->using).') ';
				} elseif (isset($class->on)) {
					$on = isset($fieldList[$class->on[1]]) ? $fieldList[$class->on[1]] : 'main.';
					$class->SQL.= ' on '.$on. $class->on[1].' = '.$class->id.'.'.$class->on[0].' ';
				}
			}
		}
		return isset($class) ? $class : false;
	}

	private function getJoinParams() {
		$joins = false;
		if ($this->join) {
			$fieldList = array();
			$joins = array();
			$raw = explode(Symbols::$clauseSep, $this->join);
			foreach($raw as $single) {
				$parsedJoin = $this->parseJoin($single, $fieldList);
				if ($parsedJoin) $joins[] = $parsedJoin;
			}
		}
		return $joins;
	}

	private function getWhereParams($array) {
		$r = '';
		foreach ($array as $key => $value) {
			$match = false;
			$key = $this->sanitizeKey($key);
			if (substr($key, 0, 1) === $this->where) {
				$alias = substr($key, 1);
				$test = explode(Symbols::$clauseSep, $value);
				/* is it a func expr? */
				if (count($test) === 3) {
					$func = $this->matchField($test[0]);
					$func = str_replace(' as '.$this->quote_char($alias), '', $func);
					$expr = $this->operator($test[1], $test[2]);
					$expr = str_replace($alias, '', $expr);
					if ($r !='') $r.= ' and '; 
					$r .= $func.$expr;
				} else {
					/* it is a key=value pair */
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

	protected function isFunction($param) {
		return strlen($param) > 3 && substr($param, -2) === Symbols::$functionIndicator;
	}

	protected function isField($param) {
		return isset($param[0]) && $param[0] === Symbols::$fieldIndicator;
	}

	protected function fieldOrStr($param) {
		if ($this->isField($param)) return $this->TABLE_PREFIX.$this->quote_char(substr($param, 1));
		if ($this->isFunction($param)) return $this->nativeAlias($param);
		return $this->s($param);
	}

	private function matchField($field) {
		foreach (Symbols::func() as $func => $delims) {
			if (preg_match('/\\'.$delims[0].'(.*?)\\'.$delims[1].Symbols::$fieldSep.'/', $field, $name)) {
				$fieldName = $this->quote_char($name[1]);
				$value = str_replace(Symbols::$fieldParamParamSep, ',', $field);
				$value = explode(Symbols::$fieldSep, $value);	

				switch ($func) {
					case 'instr':
					case 'strcmp':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						$alias = $this->fnAlias($func, $v);
						if ($alias !== false) return $alias.' as '.$fieldName;
						return $func.'('.$this->fieldOrStr($v[0]).', '.$this->fieldOrStr($v[1]).') as '.$fieldName;
						break;

					case 'json_extract':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						$alias = $this->fnAlias($func, $v);
						if ($alias !== false) return $alias.' as '.$fieldName;
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						return "json_extract(".$this->fieldOrStr($v[0]).", '$.".$v[1]."') as ".$fieldName;
						break;

/*
					case 'json_array':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						$alias = $this->fnAlias($func, $v);
						if ($alias !== false) return $alias.' as '.$fieldName;
						$params = '';
						foreach ($v as $p) {
							if ($params !== '') $params .= ',';
							$params .= $this->fieldOrStr($p);
						}
						return "json_array(".$params") as ".$fieldName;
						break;
*/

				case 'initcap':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						$alias = $this->fnAlias($func, $v);
						if ($alias !== false) return $alias.' as '.$fieldName;
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						return "initcap(".$this->fieldOrStr($v[0]).") as ".$fieldName;
						break;

					case 'concat':
					case 'date':					
					case 'substr':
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
					case 'find_in_set':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						$alias = $this->fnAlias($func, $v);
						if ($alias !== false) return $alias.' as '.$fieldName;
						$param = isset($v[1]) 
							? !Symbols::isEmpty($v[1]) ? ', '.$this->s($v[1]) : ''
							: '';
						return $func.'('.$this->fieldOrStr($v[0]).$param.') as '.$fieldName;
						break;

					case 'date_trunc':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						$alias = $this->fnAlias($func, $v);
						if ($alias !== false) return $alias.' as '.$fieldName;
						$datetime = $this->isField($v[1]) 
							? 'cast('.$this->fieldOrStr($v[1]).' as timestamp)' 
							: 'timestamp '.$this->fieldOrStr($v[1]);
						return $func.'('.$this->s($v[0]).', '.$datetime.') as '.$fieldName;
						break;

					case 'abs':
					case 'ascii':
					case 'avg':
					case 'ceiling':
					case 'char_length':
					case 'count':
					case 'curdate':
					case 'curtime':
					case 'dayname':
					case 'day':
					case 'dayofyear' :
					case 'floor':
					case 'format_bytes':
					case 'group_concat':
					case 'hour':
					case 'length':
					case 'lower':
					case 'max':
					case 'md5':
					case 'min':
					case 'minute':
					case 'month':
					case 'monthname':
					case 'now': 
					case 'pi':
					case 'rand':
					case 'reverse':
					case 'second':
					case 'sign':
					case 'sum':
					case 'unix_timestamp':
					case 'upper':
					case 'week':
					case 'weekday':
					case 'year':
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
							
					case 'char':
					case 'coalesce':
						$v = explode(Symbols::$fieldParamSep, $value[1]);
						$alias = $this->fnAlias($func, $v);
						if ($alias !== false) return $alias.' as '.$fieldName;
						if (Symbols::isEmpty($v[0])) return $func.'() as '.$fieldName;
						$param = '';

						//allow comma separated string
						if (count($v) === 1 && count(explode(',', $v[0])) > 1) {
							$v = array_map('trim', explode(',', $v[0]));
						}

						foreach($v as $p) {
							if ($param !== '') $param .= ',';
							if (Symbols::isNull($p)) {
								$param .= Symbols::$NULL;
							} else {
								$param .= $this->fieldOrStr($p);
							}
						}
						return $func.'('.$param.') as '.$fieldName;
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
		$ret = array();
		$fields = explode(',', $fields);
		foreach ($fields as $field) {
			$match = $this->matchField($field);
			$ret[] = $match ? $match : $this->quote_char($field);
		}
		return $ret;
	}

	protected static function err($action, $message = '') {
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

	private function prepared($array) {
		$func = $this->un_quote_char($this->table);
		if (!method_exists($this, $func)) {
			echo $this->err('prepared', $func.' does not exists');
			return;
		}

		$this->array = $array;
		$this->params = $this->getParams($array);
		$return = call_user_func(array($this, $func));

		/* $return can be undefined, boolean, SQL statement, array or JSON encoded resultset */
		if ($return === false || $return === true) {
			$res = json_encode(array($func => $return));
		} elseif (is_string($return)) {
			if (!$this->is_json($return)) {
				$res = $this->queryJSON($return);
			} else {
				$res = $return;
			}
		} elseif (is_array($return)) {
			$res = json_encode($return);
		} else {
			$res = json_encode(array($func => 'Not set' ));
		}
		echo $res;
	}

	private function describe() {
		if ($this->debug_sql) {
			echo json_encode( array('sql' => $this->desc($this->table, true) ));
			return;
		}
		$desc = $this->desc($this->table);
		$err = $this->error();
		if ($err !== false) {
			echo json_encode( array('describeError' => $this->error() ));
			return;
		}
		echo $desc === '[]' ? json_encode( array('describeError' => 'Empty result set')) : $desc;
	}

	private function tables() {
		if ($this->debug_sql) {
			echo json_encode( array('sql' => $this->desc_db(true) ));
			return;
		}
		$tables = $this->desc_db();
		$err = $this->error();
		if ($err !== false) {
			echo json_encode( array('tablesError' => $this->error() ));
			return;
		}
		echo $tables === '[]' ? json_encode( array('tablesError' => 'Empty result set')) : $tables;
	}

	private function testCondition($table, $params) {
		$SQL = 'select (select count(*) from '.$table.') as total, count(*) as c from '.$table.$params;
		$result = $this->queryClass($SQL)[0];
		return is_object($result) ? $result->c == $result->total : true;
	}

	private function delete($array) {
		$where = $this->getWhereParams($array);
		$id = isset($array['id']) ? $array['id'] : false;

		if ($where === '' && $id === false) {
			$this->err('deleteError', 'An id or a where section must be specified.');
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

		if ($this->debug_sql) {
			echo json_encode( array('sql' => $SQL ));
			return;
		}

		if ($this->testCondition($this->table, $params)) {
			$this->err('deleteError', 'Aborted: "'.str_replace('"', '', $where).'" would delete all rows.');
			return;
		}
		
		$error = $this->exec($SQL);

		if ($error) {
			echo $this->err('deleteError', $error['error']);
		} else {
			echo json_encode(array('recordsDeleted' => $this->affected() ));
		}
	}

	private function insert($array) {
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

		if ($this->debug_sql) {
			echo json_encode( array('sql' => $SQL ));
			return;
		}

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

	private function update($array) {
		$where = $this->getWhereParams($array);
		$id = isset($array['id']) ? $array['id'] : false;
		if ($where === '' && $id === false) {
			$this->err('updateError', 'An id or a where section must be specified.');
			return;
		}

		unset($array['id']);
		$updateArray = $this->arrayFilter($array, Symbols::andOrWhere());

		$set = array();		
		foreach ($updateArray as $key => $value) {
			$match = $this->matchField($key.Symbols::$fieldSep.$value);
			if ($match !== false) {
				$match = explode(' as ', $match);
				$match = $match[1].'='.$match[0];
				$set[] = $match;
			} else {
				$set[] = $this->quote_char($key).'='.(Symbols::isNull($value) ? Symbols::$NULL : $this->s($value));
			}
		}
		$update = implode(',', $set);
		$where = $id !== false ? ' where id = '.$id : ' where '.$where;

		$SQL = 'update '.$this->table.' set '.$update.' '.$where;

		if ($this->debug_sql) {
			echo json_encode( array('sql' => $SQL ));
			return;
		}

		if ($this->testCondition($this->table, $where)) {
			$this->err('updateError', 'Aborted: "'.str_replace('"', '', $where).'" would update all rows.');
			return;
		}
		
		$error = $this->exec($SQL);

		if ($error) {
			echo json_encode($error);
		} else {		
			echo json_encode(array('recordsUpdated' => $this->affected() ));		
		}
	}

	private function get($array, $count = false) {
		$where = $this->getWhereParams($array);
		$limit = '';
		$offset = '';
		$orderBy = '';
		$having = '';
		try {
			$joins = $this->getJoinParams();
		} catch (InvalidArgumentException $e) {
			$this->err('joinError', $e->getMessage());
			return;
		}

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
			$groupBy = !$joins ? ' group by '.$array['__groupBy'] : ' group by main.'.$array['__groupBy'];
			unset($array['__groupBy']);
		}

		if (isset($array['__having'])) {
			$hparams = explode(Symbols::$fieldSep, $array['__having']);
			$harr = array();
			foreach($hparams as $param) {
				$h = explode(Symbols::$fieldParamSep, $param);
				$harr[$h[0]] = $h[1];
			}
			$hparams = $this->getParams($harr); 
			if ($hparams !== '') $having = ' having ('.$hparams.')';
			unset($array['__having']);
		}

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
				}
			} else {
				$fields = !!$joins ? 'main.*' : '*';
			}
		} else {
			$field = isset($array['__fields']) ? $array['__fields'] : '*';
			unset($array['__fields']);
			if ($this->distinct == true) {
				$fields = 'count(distinct '.$field.') as '.$this->quote_char('count');
			} else {
				$fields = 'count('.$field.') as '.$this->quote_char('count');
			}
		}

		$params = $this->getParams( $this->arrayFilter($array, array($this->where)) );
		if ($where !== '') {
			if ($params !== '') $params .= ' and ';
			$params .= $where;
		}

		$SQL = $this->distinct == true ? 'select distinct ' : 'select ';
		if (!$joins) {
			if ($params != '') {
				$params = ' where '.$params;
				$SQL .= $fields.' from '.$this->table.$params;
			} else {
				$SQL .= $fields.' from '.$this->table;
			}
		} else {
			$SQL .= $fields;
			$SQL_join = '';
			foreach($joins as $j) {
				$SQL.= $j->fields;
				$SQL_join .= $j->SQL;
			}
			$SQL.=' from '.$this->table.' as main ';
			$SQL.= $SQL_join;
			if ($params != '') $SQL.= ' where main.'.$params;
		}

		if (isset($groupBy)) {
			$SQL .= $groupBy;
		}

		if (isset($having)) {
			$SQL .= $having;
		}

		if ($count === false) {
			$SQL .= $orderBy;
			$SQL .= $limit.$offset;
		}

		if ($this->debug_sql) {
			echo json_encode( array('sql' => $SQL ));
			return;
		}

		$result = $this->queryJSON($SQL);
		if (is_array($result)) {
			echo json_encode($result);
		} else {
			echo is_string($result) ? $result : json_encode($result);
		}
	}
	
}

$params = (isset($_GET) && count($_GET)>0) ? $_GET : $_POST;
$run = new Crudder($params);

?>

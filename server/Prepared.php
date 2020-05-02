<?php

trait Prepared {

	/**
		Example functions used by test/test.js 
		can be removed
		see server/ for documentation of how to use the API
	**/	
	public function TestHello() {
		return array('hello' => 'world');
	}

	public function TestParam() {
		$id = $this->param('id');
		return array('id' => $id);
	}

	public function TestAPIa() {
		$id = $this->param('id');
$SQL = <<<SQL
		select
			first_name,
			last_name
		from
			test_table
		where 
			id = $id
SQL;
		return $SQL;
	}

	public function TestAPIb() {
		$id = $this->param('id');
$SQL = <<<SQL
		select
			first_name,
			last_name
		from
			test_table
		where 
			id = $id
SQL;
		return $this->queryJSON($SQL);
	}

	public function ResetTestTables() {
		global $db_provider;
		$ok = false;

		switch ($db_provider) {
			case 'sqlite':
				$this->exec("delete from sqlite_sequence where name = 'test_table';");
				$this->exec("delete from sqlite_sequence where name = 'rel_table';");
				$this->exec("delete from test_table;");
				$this->exec("delete from rel_table;");
				$ok = true;
				break;

			case 'postgresql' :
			case 'postgre' :
				$this->exec("truncate table test_table restart identity;");
				$this->exec("truncate table rel_table restart identity;");
				$ok = true;
				break;

			case 'mariadb' :
			case 'mysql' :
				$this->exec("truncate table test_table;");
				$this->exec("truncate table rel_table;");
				$ok = true;
				break;

			default :
				break;
		}
		return $ok == true 
			? array('success' => true, 'db_provider' => $db_provider) 
			:	array('error' => 'Missing or unknown db_provider');
	}

}

?>

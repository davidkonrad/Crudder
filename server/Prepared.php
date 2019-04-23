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


}

?>

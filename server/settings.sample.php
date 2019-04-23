<?php
/**
 * Settings for crudder Db.php.
 *
 * Add this file to your .gitignore !!
 * 
 */


//mysql | sqlite | postgresql
$db_provider = 'mysql';

//credentials, the right one will be used
$pw_local = array(
	'database' => '',
	'hostname' => '',
	'username' => '',
	'password' => ''
);
$pw_server = array(
	'database' => '',
	'hostname' => '',
	'username' => '',
	'password' => ''
);

//encryption key
$secret_token = '';

//MySQL / MariaDB only
$collate = 'utf8_danish_ci';


?>

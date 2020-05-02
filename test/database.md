# Create / reset Crudder test tables for SQLite, PostgreSQL and MySQL.

In order to run the test you need to create a small test-database.  

There is a premade SQLite db in /db/test_crudder_sqlite.db. 
The If you just want to try the test out, you can use the premade SQLitedb in /db/crudder_test_sqlite.db. 
  already exists  You must setup a test-database before you can run the test.  The easiest way to start is to use the SQLite 
Before you run the test you must be sure you have a Setup a database 
Always forgetting the syntax. 

	sdf
	fdfsdfsdfsdf
	


##SQLite
Login 
```
$  sqlite3 crudder_test.db
```

Create
```
CREATE TABLE test_table ( 
  id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT, 
  first_name NATIVE CHARACTER(30) NOT NULL,
  last_name NATIVE CHARACTER(30) NOT NULL,
  int_value INTEGER DEFAULT 0,
  float_value INTEGER DEFAULT 0.0,
  date_value DATE
);

CREATE TABLE rel_table (
  id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT, 
  table_id INTEGER DEFAULT NULL,
  text_value NATIVE CHARACTER(30) NOT NULL
)

```

Truncate
```
sqlite> delete from test_table;delete from rel_table;
sqlite> delete from sqlite_sequence where name='test_table' or name = 'rel_table';
```

Logout 
```
sqlite> .quit
```


### MySQL

Login
```
$ mysql -u root -p
mysql>  use test;
```

Create
```
create table `test_table` (
  `id` int(11) NOT NULL,
  `first_name` varchar(30) NOT NULL,
  `last_name` varchar(30) NOT NULL,
  `int_value` int(10) DEFAULT '0',
  `float_value` float(5,2) DEFAULT '0.00',
  `date_value` date DEFAULT NULL
) DEFAULT CHARSET=utf8;
```

Truncate
```
mysql> truncate table test_table;
```

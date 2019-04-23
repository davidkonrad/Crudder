# Reset the test_table

Always forgetting the syntax. 

###SQLite
Login 
```
$  sqlite3 test.db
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
```

Truncate
```
sqlite> delete from test_table;
sqlite> delete from sqlite_sequence where name='test_table';
```

Logout 
```
sqlite> .quit
```

### PostgreSQL
truncate
```
test=# truncate table test_table restart identity;
```
create
```
CREATE TABLE test_table (
  id serial PRIMARY KEY,
  first_name varchar(30),
  last_name varchar(30),
  int_value integer default 0,
  float_value decimal(10,2) default 0.00,
  date_value date default NULL
);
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
mysql> truncate table test_table;;
```

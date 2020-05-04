# Setup MySQL / MariaDb for test

### Create a crudder_test database
Login to mysql

```bash
$ mysql -u root -p
```
Create database and use it  
```bash
mysql> create database crudder_test default charset=utf8;
mysql> use crudder_test;
```
Create the following tables 
```sql
create table test_table (
  id int(11) not null auto_increment,
  first_name varchar(30) not null,
  last_name varchar(30) not null,
  int_value int(10) default '0',
  float_value float(5,2) default '0.00',
  date_value date default null,
  primary key (id)
) ; 

create table rel_table (
  id int(11) not null auto_increment,
  table_id int(11) default null,
  text_value varchar(30) not null,
  primary key (id)
);
```
The tables can be resetted by hand this way
```bash
mysql> truncate table test_table;
mysql> truncate table rel_table;
```
Exit postgresql
```bash
mysql>  exit
```

### Set credentials for crudder
Open ```/server/settings.php```. Find the ```'mysql_test'``` array 

```php
$defaults['mysql_test'] = array(
  'LOG_QUERY' => false,
  'LOG_ERR' => false,
  'db_provider' => 'mysql',
  'local' => array(
     'database' => 'crudder_test',
     'hostname' => 'localhost',
     'username' => 'root',
     'password' => 'password'
  )
);
```
Change username / password to your need. At the very end of the file you find ```useSetting(...)```, change that to use ```'mysql_test'``` 

```
useSetting('mysql_test');
```
Save, go to ```/test/``` and type
```bash
$ npm test -mysql
```


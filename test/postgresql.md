#Setup PostgreSQL for test

### Create a crudder_test database
Login to postgresql 

```
$ psql -U postgres
```
Create database and connect 

```
postgres=# create database crudder_test;
postgres=# \c crudder-test
crudder_test=#
```
Create the following tables 

```
create table test_table (
  id serial primary key
  first_name varchar(30),
  last_name varchar(30),
  int_value integer default 0,
  float_value decimal(10,2) default 0.00,
  date_value date default NULL
);

create table rel_table (
  id serial primary key,
  table_id integer,
  text_value varchar(30)
);
```
The tables can be resetted by hand this way
```
crudder_test=# truncate table test_table restart identity;
crudder_test=# truncate table rel_table restart identity;
```
Exit postgresql
```
crudder_test=# \q
```

### Set credentials for crudder
Open ```/server/settings.php```. Find the ```'postgresql_test'``` array 

```
$defaults['postgresql_test'] = array(
  'LOG_QUERY' => true,
  'LOG_ERR' => true,
  'db_provider' => 'postgresql',
  'local' => array(
     'database' => 'crudder_test',
     'username' => 'postgres',
     'password' => ''
   )
);
```
Change username / password to your need. At the very end of the file you find ```useSetting(...)```, change that to use ```'postgresql_test'``` 

```
useSetting('postgresql_test');
```
Save, go to ```/test/``` and type
```
$ npm test
```
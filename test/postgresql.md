# Setup PostgreSQL for test

### Create a crudder_test database
Login to postgresql 

```bash
$ psql -U postgres
postgres=#
```
Create database and connect 

```bash
postgres=# create database crudder_test;
postgres=# \c crudder-test
crudder_test=#
```
Create the following tables 

```sql
create table test_table (
  id serial primary key,
  first_name varchar(30) not null,
  last_name varchar(30) not null,
  int_value integer default 0,
  float_value decimal(10,2) default 0.00,
  date_value date default NULL
);

create table rel_table (
  id serial primary key,
  table_id integer,
  text_value varchar(40)
);
```
Or, if you started up psql from within the `/test` directory
```
crudder_test=# \i db/test.postgresql.sql;
```

The tables can be resetted by hand this way
```bash
crudder_test=# truncate table test_table restart identity;
crudder_test=# truncate table rel_table restart identity;
```
Exit postgresql
```
crudder_test=# \q
```
<br>
### Set credentials for crudder
Open ```/server/settings.php```. Find the ```'postgresql_test'``` array 

```php
$defaults['postgresql_test'] = array(
  'LOG_QUERY' => false,
  'LOG_ERR' => false,
  'db_provider' => 'postgresql',
  'local' => array(
     'database' => 'crudder_test',
     'username' => 'postgres',
     'password' => 'password'
   )
);
```
Change username / password to your need. At the very end of the file you find ```useSetting(...)```, change that to use ```'postgresql_test'``` 

```
useSetting('postgresql_test');
```
Save, go to ```/test/``` and type
```bash
$ npm test
```


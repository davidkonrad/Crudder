# Setup SQLite for test

### Create a crudder_test database
```bash
$ sqlite3 crudder_test.db
sqlite>
```
```sql
create table test_table (
  id integer not null primary key autoincrement,
  first_name varchar(30),
  last_name varchar(30),
  int_value integer default 0,
  float_value decimal(10,2) default 0.00,
  date_value date default NULL
);

create table rel_table (
  id integer not null primary key autoincrement,
  table_id integer default null,
  text_value varchar(30) not null
);
```
The tables can be resetted by hand this way
```bash
sqlite> delete from sqlite_sequence where name = 'test_table';
sqlite> delete from sqlite_sequence where name = 'rel_table';
sqlite> delete from test_table;
sqlite> delete from rel_table;
```
Exit sqlite
```
sqlite>  .quit
```

### Set credentials for crudder
Open ```/server/settings.php```. Find the ```'sqlite_test'``` array 

```php
$defaults['sqlite_test'] = array(
  'LOG_QUERY' => false,
  'LOG_ERR' => false,
  'db_provider' => 'sqlite',
  'local' => array(
      'database' => '/db/crudder_test_sqlite.db'
   )
);
```
Change database path to the file you just created. At the very end of the settings.php you find ```useSetting(...)```, change that to use ```'sqlite_test'``` 

```
useSetting('sqlite_test');
```
Save, go to ```/test/``` and type
```bash
$ npm test -sqlite
```


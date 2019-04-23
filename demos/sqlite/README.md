# Crudder SQLite demo

This diminutive demo show how to connect to and work with a SQLite database file.  You will need SQLite itself to be installed / running and the SQLite3 module enabled / installed in your local apache / php, i.e `php*-sqlite*`. 

#### demo.db 

`demo.db` contain one table created like this :

```sql
CREATE TABLE user ( 
  id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT, 
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,  
  email TEXT NOT NULL
);

INSERT INTO user(first_name, last_name, email) 
VALUES ('Arthur', 'Dent', 'arthur@hitchhiker.net');
```

#### Run the demo

It is assumed you have cloned / unzipped crudder into your `www` root and are running a localhost :

```no
http://localhost/<path-to-crudder>/crudder/demos/sqlite/index.html
```

Now, go to `crudder/server` and copy `settings.sample.php` into `settings.php` (if you not already have done that) and edit the file so it look like this:

```php
<?php
/**
 * Add this file to your .gitignore !!
 */

$db_provider = 'sqlite';
$pw_local = array(
  'database' => '../demos/sqlite/demo.db',
);

?>
```

Now you are done. If you have `localhost/../crudder/demos/sqlite/` open in the browser, hit `F5` and it should look more or less like this:

![crudder SQLite Demo](../../media/sqlite-demo.png)


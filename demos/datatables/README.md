# crudder as DataTables serverSide backend

crudder can be used to other great things than just serving its own JS library.  An example is [**DataTables**](https://datatables.net/), the world leading table manipulation library used on many pages and ported to many frameworks.  

With a little "middleware" magic (by hooking into DataTables `xhr` events), crudder can act as a [DataTables serverSide](https://datatables.net/manual/server-side) backend. And if you are using crudder as backend, you might use the rest of the API on the table as well. I.e, you can setup a fully editable DataTable in minutes!

This demo show DataTables / crudder `serverSide` processing on a table with ~300.000 records. You can create / delete rows and export to PDF / Excel.

### Setup sample database

This DataTables demo require a lot of data to be illustrative, so we are going to use MySQL's [Employees Sample Database](https://dev.mysql.com/doc/employee/en/) (~75mb). Clone the repo :
```
 git clone https://github.com/datacharmer/test_db.git
```

Import the database

```
cd test_db
mysql -u USERNAME -p < employees.sql
```

### Settings

Go to `/crudder/server` and copy `settings.sample.php` into `settings.php` (if you not already have done that) and edit the file so it look like this:

```php
<?php
/**
 * Settings for crudder Db.php.
 * Add this file to your .gitignore !!
 */

$db_provider = 'mysql';
$pw_local = array(
  'database' => 'employees',
  'username' => 'USERNAME',
  'password' => 'PASSWORD'
);

?>
```

in this demo. As sample we use 
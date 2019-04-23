# crudder PostgreSQL demo

This demo demonstrates how to connect to and work with a PostgreSQL database.  It also demonstrates how to use encryption. You will need PostgreSQL itself to be installed / running and the `php-pgsql` module enabled / installed in your local server / php.

## Setup PostgreSQL
The demo is connecting to a "demo" database as user "demo" with password "demo":

Create the "demo" user:
```bash
$ sudo -u postgres createuser --interactive
```

Follow the instructions; then create the "demo" database:
```bash
$ sudo -u postgres createdb demo
```

Add "demo" as user 
```bash
$ sudo adduser demo
```

Connect to the database:
```bash
$ sudo -i -u demo
$ psql
```

Create the demo table:
```sql
CREATE TABLE "user" (
  id serial PRIMARY KEY,
  first_name varchar(50),
  last_name varchar(50),
  email varchar(50)
);

INSERT INTO "user" (first_name, last_name, email) 
VALUES('Arthur', 'Dent', 'arthur@hitchhiker.net');
```
Also, if you have not set the password for user "demo" yet :

```sql
ALTER USER demo WITH PASSWORD 'demo';
```

## settings.php

It is assumed you have cloned / unzipped crudder into a directory in your `/www` directory, and you have a running localhost :

```bash
http://localhost/<path/to>/crudder/demos/postgresql
```

Now, go to `/crudder/server` and copy `settings.sample.php` into `settings.php` (if you not already have done that) and edit the file so it look like this:

```php
<?php
/**
 * Add this file to your .gitignore !!
 */
$secret_token = 'our little secret';
$db_provider = 'postgresql';
$pw_local = array(
  'database' => 'demo',
  'username' => 'demo',
  'password' => 'demo'
);
?>
```

## Run the demo
```bash
http://localhost/<path/to>/crudder/demos/postgresql
```

It should look more or less like this:

<img src="demo-screenshot.png" style="border:1px solid #ebebeb"> 



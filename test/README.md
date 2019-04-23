# Test

A [Rube Goldberg machine](https://upload.wikimedia.org/wikipedia/commons/a/a9/Rube_Goldberg%27s_%22Self-Operating_Napkin%22_%28cropped%29.gif) like Crudder could not be made without some thoroughly testing.  Everything you do with Crudder involves 

* DBMS
* Middleware port to DBMS
* Http server
* Serverside scripting that 
    * responds to http requests 
    * translates those requests to database requests 
* Clientside scripting that translates object literals to http requests

Therefore the only sort of test that makes sense is testing the entire food chain as a whole, i.e the client exactly the same way as it was used in an webapp. 

The test suite is a `nodejs` / `npm` app using [**Mocha**](https://mochajs.org/) and [**Chai**](https://www.chaijs.com/). It creates a Crudder instance connected to a test database and executes a range of CRUD operations that is compared with predefined expected results.  The test also cover all supported [SQL functions](../functions.md) and expressions in various combinations (huge task, still in progress). 

By doing this test every bit of Crudder is examinated. Also it is a good way to test up against different databases. 

### Run the test

You must create / setup a test database.  See [restart.md](restart.md) for SQL scripts and "cheatsheet" for truncating the test table.  You can start with the "fresh" demo SQLite test database in `db/test.sample.db`, copy that to `db/test.db`:

```
$ cd test
$ cp db/test.sample.db db/test.db
```
Alter server/settings.php :

```php
<?php
/**
 * Add this file to your .gitignore !!
 */
$db_provider = 'sqlite';
$pw_local = array(
   'database' => '../test/db/test.db'
);
?>
```

Maximize your console, perhaps `$ reset` as well

```
$ npm install
$ npm test -sqlite
```
Scroll to the top of the console and you should see something like this :





<img align="left" src="../media/test-no-permissions.png" style="width:100%;">
<br>
You cannot run the test becuase the test database is write protected. Fix this, for example with 

```
$ sudo chmod -R 777 db/
```
Run the test again

```
$ reset
$ npm test -sqlite
```
And the test should go through; currently 184 "handwritten" tests, each with a specific purpose and an unambiguous expected result. 

<img align="left" src="../media/test-ok-first-time.png" style="width:100%;">

The test is built up as a list of tasks (the bg-colored labels) and some tests below each task. 

#### DbProvider target and output

Specify the DB target by adding a `-mysql` -`postgre` or `-sqlite` flag; example

```
$ npm test -mysql
```

Crudder ensures that the same client JS up against different backend DBMS'es return the same predictable results.  However, for `date_format()` and a few other functions the DBMS'es have different syntaxes. If you specify the DB type the correct syntax is used and the test can go through successfully. 

Add `-code` flag to show a sample JS for each test, add `-sql` to show the (pseudo) SQL that is expected to be executed on the DBMS:

```
$ npm test -postgre -code -sql
```

Will produce output like this:

<img align="left" src="../media/test-code-sql-output.png" style="width:100%;">





 expected to reproduce the test and/or the expected SQL that is executed. 
For each test there is sample JS 
The test is as described above rather verbose.  You can turn the JS samle or the SQL sample (or both) off by -nocode and -nosql

$ npm test -postgre -nocode -nosql 

Change output from 








   requirements  a few differences regarding expected input, for 
The great thing about 
Crudder 
Even though Crudder ensure that you can use the same JS client code up against different DM
The only difference is 
This has only influence for certain test where 
This has really 
You can specify the DB target via -mysql 

* Http server



The output look You will se something If the test run n the top of the console you will most likely see something like this



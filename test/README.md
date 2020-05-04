# crudder tests

crudder is a kind of [Rube Goldberg machine](https://upload.wikimedia.org/wikipedia/commons/a/a9/Rube_Goldberg%27s_%22Self-Operating_Napkin%22_%28cropped%29.gif) and could not be made without some thoroughly testing.  

The test is a `nodejs` script using [**`Mocha`**](https://mochajs.org/) and [**`Chai`**](https://www.chaijs.com/). It creates a crudder instance connected to a test database and executes a range of CRUD operations that is compared with predefined expected results.  The test also cover all supported `SQL functions](../functions.md) and expressions in various combinations (huge task, still in progress). 

By doing this test every bit of Crudder is examinated. Also it is a good way to test up against different databases. 

### Prepare the test

Go to ```test/```, install dependencies 
```
$  npm install 
```
#### Create test database
You need to create a database and two small tables.  
- [Setup a SQLite test database](sqlite.md)  (same as default test below)
- [Setup a PostgreSQL test database](postgresql.md) 
- [Setup a MySQL test database](mysql.md) 

#### Run the default SQLite test
A SQLite test database is located in `/test/db/`. Ensure there is read/write privileges to `crudder_test_sqlite.db `

```
.../test$ sudo chmod 777 db/crudder_test_sqlite.db
```
By default `server/settings.php` has `useSetting('sqlite_test');` so run by
```
$  reset
$  npm test -sqlite
```
Hopefully you see something like this if you scroll to top of the terminals output
<img align="left" src="media/first-time.png" style="width:100%;">

ggggggggggg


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



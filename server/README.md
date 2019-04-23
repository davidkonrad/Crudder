# crudder /server

The clientside JS talks to the DBMS via `/server/crudder.php`.  See manual.md for details about setting path to the server.  crudder.php read (includeds) a settings.php which hold info about the DB connection. You can copy part of settings.sample.php or look at the instructions in the demos, if you are in doubt. . The small set of options are:

$option | Meaning | Remarks
:------------ |:-----------|:-----------
$db_provider | Type of DbProvider | mysql, mariadb, sqlite, postgresql
$pw_local | localhost credentials |
$pw_server | server credentials  |
$LOG_QUERY | log queries | 
$LOG_ERR | log errors |
$charset | connnection charset | $charset = 'Latin-1';
$collate | collation in connection (and queries) | MySQL-specific
$token | encryption token | $token = "our little secret";

dns crudder.php.  can be targeted through as relative  targeted directly (as a fully qualified path on the server) or as relative , either direct . As you see in README.md and in the /demos,  it is required that the relative path to this directory is set, for example  :

const crud = new crudder({ api_path: '.../server/' })


For the server, your own settings is 
The low level 
For settings 
The 
As 
crudder.php 
crudder.php read settings.php 

, so most essential setting and the only required 
, either by native fetch() or jQuery as  which is the heart of thgis connect to the DB through 
The clientside scripts clientisde javascript files

```
crudder
└───server
│   ├── pw.php
│   ├── Db.php
│   └── crudder.php
└───client
    ├── crudder.es6.js    
    ├── crudder.jquery.js
    ├── crudder.service.js
    └── crudder.models.js    
```

#### Client side libraries

File | Libeary | Sample
------ | -------  | --------
crudder.js  | window.CRUD | 27
type  | varchar | mammals
name | varchar | Tiger


crudder/api
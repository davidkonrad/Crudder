# Manual

An crudder instance is created by

```javascript
const crud = new crudder({ options }) 
```
For security reasons you can only create one instance at a time. Available options

Name |Description |Default |example
:------------ | :-------------| :-------------| :-------------
api_path | Path (relative) to /server/ | | 'crudder/server/ '
host | Server host.  Seldom needed | | 'https<k>://exa</k>mple&#46;com/'  
encrypt| Enable encryption | false | true
token | Encryption key | | 'my secret key'
readonly | Only getter methods is exposed in the API | false | true
insert | Insert methods are exposed to the API | false | true
update | The update method is exposed to the API | false | true
delete | Delete methods methods are exposed to the API | false | true

Read later about security and pitfalls. After all, by using Crudder you are daring with exposing an API to evil people. The crudder instance will expose the desired methods only. A default crudder instance will only expose getter methods. A typical crudder implementation that need to retrieve some data and eventually update some records would be like 

```javascript
const crud = new Crudder({
   api_path: 'crudder/server/',
   insert: true,
   update: true,
})
```

<br>
### API Methods

A crudder instance provide - according to the initialisation - the following methods :

Name |Description| Example| Readonly 
:------------ | :-------------| :-------------| :-------------
create(), insert() | Create a record | .create('user', { first_name: 'Arthur' })
read(), get() | Fetch some data |  `.get('user', { first_name: 'Arthur' })`| Yes
readOne(), getOne() | Fetch a single record | `.getOne('user', { first_name: 'Arthur' })` |  Yes
update() | Update one or more records | `.update('user', { id: 42, first_name: 'Arthur' })` |
delete(), remove() | Delete one or more records | `.delete('user', { id: 42 })` 
count() | Perform a count() statement |  `.count('user', { first_name: { like '%A' }})`  | Yes
describe() | Describe a table |   `.describe('user')`  | Yes
prepared() | Run a PHP function serverside |   `.prepared('ServerFunc', { id: 42 })` |  Yes
encrypt() | Turn encryption on / off |   `.encrypt(false)` |  Yes
getToken() | Get the secret key from server |   `.getToken().then(function(res) { ..` |  Yes

All methods (except `encrypt()`) return a promise with a response in JSON format.  The typical usage is

```javascript
crud.<method>('tableName', params).then(function(res) { .. }) //es5 style
crud.<method>('tableName', params).then(res =>  .. )  //es6 style
```
## create(), insert()

Create a new record by passing field values as object literal :

```javascript
var params = {
  first_name: 'Arthur',
  last_name: 'Dent',
  email: 'arthur@hitchhiker.net'
}

crud.insert('user', params).then(function(res) { 
  newRecord = res[0]  
})
```
If the record is succesfully inserted it is passed back in the promise, useful for obtaining the `id` or other values. 

## read(), get()

Getter methods have two arguments, `params` and `selectParams`, both are optional :

```javascript
crud.get('user', params, selectParams }).then(function(res) { ... }) 
```

#### `params`
The simpliest usage is just passing `field_name: value` pairs corresponding to your intended `SELECT` criterias.  If you have 

```javascript
crud.get('user', { first_name: 'Arthur', last_name: 'Dent' }).then(function(res) { ... }) 
```
...then it is literally the same as 

```javascript
SELECT * FROM user WHERE first_name="Arthur" AND last_name="Dent"
```
You can pass more complex `WHERE` criterias on the form `field: { operator: value }`. The following common SQL operators are supported :

Operator Name | Meaning | Example
:------------ | :-------------| :-------------
not | &lt;> |  `first_name:  { not: 'Arthur' }`
like | LIKE |  `first_name:  { like: 'a%' }`
notLike | NOT LIKE |  `first_name:  { notLike: 'a%' }`
gte | >= |  `year:  { gte: 1942 }`
gte | > |  `year:  { gt: 'b' }`
lte | <= |  `year:  { lte: 1942 }`
lt | < |  `year:  { lt: 'b' }`
regexp | REGEXP |  `first_name:  { regexp: '^[a-d]' }`
between | BETWEEN "a" AND "b" |  `first_name:  { between: ['a',  'b'] }`
notBetween | NOT BETWEEN "a" AND "b" |  `first_name:  { notBetween: ['a',  'b'] }`
in | IN ["a", "b"] |  `first_name:  { in: ['a',  'b'] }`
notIn | NOT IN ["a", "b"] |  `first_name:  { notIn: ['a',  'b'] }`
is<sup>*</sup> | IS |  `date:  { is: 'null' }`
isNot<sup>*</sup> | IS NOT  |  `date:  { isNot: 'null' }`

<sup><small>* `is` and `isNot` are speciel expressions targeting `null` only.</small></sup>

Add a `or` or `and` section as array of `field_name: value` or operator literals, if you want additional `or` or `and` statements :

```javascript
params.or = [
  { first_name: 'Peter' },
  { first_name: { like: 'Pet%' } },
  ...
]
params.and = [
  { year: { gt: 1999 } },
  ...
]
```
#### `selectParams`

selectParams is used for SQL specific instructions. For now `limit`, `order` and  `offset` are supported. If you want to specify which fields from the table that should be selected, include a `fields` array. A full example could look like this :

```javascript
{ 
 orderBy: {
   field: 'first_name',
   order: 'desc'
 },
 limit: 25,
 offset: 10,
 fields: ['first_name', 'last_name' ]
}
```javascript
`orderBy` can also take a string, i.e `orderBy: 'last_name'`.  The same goes for `fields` which can be expressed as `fields: 'first_name, last_name'`.

#### Shorthand for `fields` definition
An alternative way to specify the field list can be done in the function header. Instead of passing the table name as a string, you can pass a literal on this form:

```javascript
crud.get({ user:['first_name', 'last_name'] }, { first_name: { like: 'a%' } }).then(function(res) { ... })
```

## Joins
Join clauses is defined in selectParams.  Unlike SQL functions crudder does not try to simulate joins when they are not supported. PostgreSQL have more complex join capabilities than MySQL, and SQLite does not support right joins at all. 

#### Join two tables 
Imagine you have a user table and an address table with a user_id relation to user:

```javascript
crud.get('user', {}, {
  join: { 
     left: { table: 'address', on: ['user_id', 'id'] }
  }      
}).then(function(res) {
  console.log(res)
})   
```
This will select all users and their address combined (if a address exists).  Use ```fields``` to specify field selection on both sides 

```javascript
crud.get('user', {}, {
  fields: ['first_name', 'last_name'],
  join: { 
    left: { 
      table: 'address', 
        on: ['user_id', 'id'],
        fields: [ 'street_name', 'zip_code']
      }
   } 
})
```
You can have multiple joins of the same type if you pass them as array
```javascript
crud.get('user', {}, {
  fields: ['first_name', 'last_name'],
  join: { 
     left: [
       { table: 'address',  on: ['user_id', 'id'],  fields: [ 'street_name', 'zip_code'] },
       { table: 'images',  on: ['id', 'image_id'],  fields: [ 'image_path'] },     
     ] 
  } 
})
```



All fields from both tables will be included. 




if they exists their adresses. ## update()

If a table have an id field, updates are very simple 

```javascript
crud.update('table', { id: 42, endOfUniverseDate: null })
```

Crudder looks for an id reference and construct the SQL according to that. If you not have an id field you must use a where-clause :

```javascript
crud.update('table', { endOfUniverseDate: 'null', where: { myid: 42 }})
```

Look elsewhere in the documentation for how to construct where-or-and clauses. As you may have figured out, you can use the native javascript type ```null``` to update a field to ```NULL```.  You can also use ```'null'```. Updating is straight forward and can intuitively be figured out :

```javascript
function test() {
   const update_object = {
      first_name: 'Arthur',
      last_name: 'Dent',
      id: 42
   }
   return crud.update('test_table', update_object) 
}
test().then(function(result) {
  //should return the literal { recordsUpdated: 1 }
})
```
## remove(), delete()

Delete one or more records matching the values passed as object literal:

```javascript
crud.delete('user', { id: 42 }).then(function(res) { ... })
```
Return values

Name | Meaning 
:------------ |:-----------
recordsDeleted | number of records deleted
failed | &#123; failed: "deleteError", message: "cause of error" }

#### Must have `id` or `where` clause 

`delete()` will only accept the passed params if

- An `id` is specified with a value (as in the sample above), or
- A `where` clause is specified :

```javascript
crud.delete('user', { where: [{ first_name: { eq: 'Arthur' }]).then(function(res) { ... })
```
This will delete users with first name Arthur. Once you have defined an `id` or a `where` clause you can combine with any number of `field:value` pairs and / or `and` / `or` clauses:

```javascript
//delete all users with first name beginning with "Art" or has last name "Dent"
crud.delete('user', { 
  where: [{ substr: [':first_name', 1, 3] }, { eq: 'Art' }}],
  or: [{ last_name: 'Dent' }]
}).then(function(res) { ... })

//delete messages from year 2018 
crud.delete('message', { 
  where: [{ year: ':created_date' }, {  between: [2017, 2019] }}]
}).then(function(res) { ... })

```
#### Rejects "all positive" clauses
The requirement for at least an `id` (which obviously not need to be a key in the table) or a `where` clause is meant as a minimum precaution to prevent unintentional deletion of records.  But even if a `where` clause is present we need to be careful:

```sql
crud.delete('user', { where: [{ 'null': null }]).then(...
crud.delete('user', { where: [{ 42:42 }]).then(...
```
(you get the picture) is actually the same as :

```sql
delete from user where null = null;
delete from user where 42 = 42;
```
Which is not good. To prevent this crudder evaluates the criterias passed to `delete()`: If they seem to end up in a "all positive" match the execution will fail with a `deleteError`. 

#### Think twice 
crudder is readonly by default, by design. In fact, delete was not part of the original codebase. Think twice before you instantiate with readonly
If you not have in need for delete() in your code then be sure to instantiate EasyCrud with readonly: true, even if you are have followed the security instructions carefylly. Better safe than sorry. 
## Error handling

Crudder does a good job of catching errors and wrapping them into the response. There are two categories of error :

#### error

```
{ error: "SQLSTATE[HY000]: General error: no such table: user" }
```

This means a general fubar error. If you see this error, there are something completely wrong serverside. Whatever the error is it is passed back in the response.

#### failed

```
 { "failed":"prepared","message":"MyFunction does not exists" }
```
This is Crudder errors. You can expect to receive failed if you have spelling issues in your SQL function names (or prepared functions as above), if you not pass the required params to a function and so on.


### Handling errors in code

You must detect and handle errors yourself. For example

```javascript
crud.get('user', { id: 42 }).then(function(res) {
  if (res.error) { ... }
  if (res.failed) { ... }
  // the easiest way is to see if the result is an array
  if (!res.length) { 
    //an error occured
    //obviously this does not apply to getOne() / readOne()
  }
})  
```

But in fact you should never need to handle errors this way. If you get errors you have either a severe problem serverside or are doing something wrong in the code, both problems should be solved.  Used correct the worst thing you can expect from a Crudder method is an empty array or object, as you can see for yourself in the test. 

#### then() ...catch()
If you set the `reject_on_error` flag, all errors are *rejected* instead of being *resolved*. By that you can handle Crudder errors as exceptions. It is a good idea if you want to separate error handling from the rest of the code :

```javascript
crud.get('user', { id: 42 })
.then(function(res) { ... })
.catch(function(err) { ... })
```
You can see the [SQLite demo](demos/sqlite/) for an example of such error handling. I expect people trying the demo will forget to alter `settings.php` or grant permissions to the demo table, so a `catch()` is added to the call:

```javascript
crud.get('user').then(function(rows) {
  table.innerHTML = ''		
  rows.forEach(function(row) {
    ...
   })
})
.catch(function(err) {
  console.log(err)
  console.log('Have you updated settings.php to use /demo.db? Can the www-user read/write to /demo.db?')
})
```
### Prepared

The above mentioned methods and their usage covers literally any aspect of the CRUD concept. But everyone will at some point realize the need for more complex operations than just simple SQL on single tables. That could be SELECT statements using JOIN's, a series of SQL statements that update multiple tables or whatever. 

The `prepared()` method let you execute a function in your PHP backend.  You *may* use the crudder API and return some data, but you are not limited to do so, and the executed code does not have to be related to your database or this library at all. 

#### How to create a prepared function

Prepared functions should be added to `/server/Prepared.php`. Prepared php holds a `trait` called `Prepared` which is included and used in the `crudder` class.  You are free to create additional traits and include them to the EeasyCRUD class, Prepared.php is just a starting point. 

Imagine we have an address table with a 1:1 relationship to the user from above. We want to join the address to user so we dont have to find the correct address in an get() after a user is loaded:

```php
<?php

trait Prepared {

  public function UserWithAddress() {
     $id = $this->param('id');
$SQL = <<<SQL
	  select
	     u.first_name,
	     u.last_name,
	     a.street,
	     a.city,
	     a.zipcode
       from user u
       left join address a on a.id = u.address_id
       where u.id = $id  
SQL;
		return $SQL;
  }
}

?>
```
Notice the use of the helper method `param()`, and that the function return a SQL statement as string. A function can also return a raw DB result (the outcome of a `$this->query($SQL)`), a DB result encoded to JSON (the outcome of `$this->queryJSON($SQL)`) or for example a custom message like `json_encode(array('response' => 'ok'))`. 

The PHP function above is executed from the client by 

```javascript
crud.prepared('UserWithAddress', { id: clara_id }).then(function(res) { ... })
```

 Prepared is a very powerful feature that will be desribed more thorughly in future versions of this document.  


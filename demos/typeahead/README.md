# Crudder Typeahead Demo

It is easy to use Crudder as source for other libraries or plugins.  In this demo it is used as remote source for the well known [Bootstrap-3-Typeahead](https://github.com/bassjobsen/Bootstrap-3-Typeahead) which I believe in various incarnations is the most popular standalone typeahead out there. 

It is included in the `demos/typeahead/` directory or can be downloaded by `git clone https://github.com/bassjobsen/Bootstrap-3-Typeahead.git`.

#### Setup the demo

We are going to use the same MySQL Employees sample database as in the [DataTables serverSide demo](../demos/datatables/), so if you not already have imported the sample DB follow the instructions there and change `settings.php` to

```php
<?php
/**
 * Add this file to your .gitignore !!
 */
$db_provider = 'mysql';
$pw_local = array(
  'database' => 'employees',
  'hostname' => 'localhost',
  'username' => 'USERNAME',
  'password' => 'PASSWORD'
);
?>
```

#### The demo code explained

First a Crudder instance is created

```javascript
const crud = new Crudder('../../server')
```
Then we define the basic setup for the data we want to fetch, We want the most important fields from the employees table, sorted by first_name and last_name, limited to 10 at a time:

```javascript
const selectParams = { 
  fields: [ 
     'first_name',
     'last_name',
     'emp_no',
     'hire_date',
     'birth_date'
  ],
  limit: 10,
  orderBy: 'first_name, last_name'
}
```

Then we setup a where template 

```javascript
const params = { where: [{ 
  concat: [':first_name', ' ', ':last_name'], 
  like: '' 
}]}
```

This means concat first_name and last_name and use a like statement on the result, in pseudo SQL 

```sql
... where concat(first_name, ' ', last_name) like "%query%"
```

Now the typeahead is initialised using the crudder instance as source.  Every time the user hits a key source is triggered, and before we call crud.get() we update the where template with the new query:

```javascript
$('#typeahead').typeahead({
  minLength: 1,
  source: function(query, process) {
    params.where[0].like = '%' + query + '%'
    crud.get('employees', params, selectParams).then(function(res) {
      return process(res)
    })
  },
  displayText: function(item) {
    return item.first_name + ' ' + item.last_name
  },
  afterSelect: function(item) {
    $('#employee').text( JSON.stringify( item, null, " ") )
  }
})
```

The afterSelect hook is just for doing something. It show a formatted version of the selected record in in a &lt;pre> element. Hopefully, in your browser it should look more or less like this:

![crudder typeahead Demo](../../media/typeahead-demo.png)


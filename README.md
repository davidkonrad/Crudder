# Crudder

A full-stack framework that makes it very easy to do [CRUD](https://en.wikipedia.org/wiki/Create,_read,_update_and_delete) directly from javascript in the browser. Here is how it works:
<img src=".media/flowchart.draw.io.png">

#### No dependencies and universal use
Crudder has no dependencies and no special prerequisities for neither server or DBMS. Or your tables. It runs on PHP from 5.3.x to 7.3.3 (latest version tested). You should be able to work with your legacy data right away.  

The JS library is completely agnostic, use it as middleware behind your JS setup (vanilla, jQuery, Vue, React, node ..). You can use `crudder.es5.js`  (by babel) if compatibility with older browsers is a concern.

#### Small footprint 
The entire production codebase (- demos, test etc) is less than two thousand lines.  Over a network the JS part is less the size of an avatar image. 

1. Download or install crudder into the project where you want to use it

``` 
git clone https://github.com/davidkonrad/crudder.git
```
 
2. Set credentials for your database. See how in the server [README.md](server/)
3. Include the Crudder JS library
```html
<script src="crudder/client/crudder.es6.min.js"></script>
```

4. Create a Crudder instance
```javascript
const crud = new Crudder({ api_path: 'crudder/server/' })
```

5. Work with your DB tables :

```java
crud.getOne('user', { id: 42 }, { fields: ['name', 'email'] }).then(res) { .. })
crud.update('user', { id: 42, name: 'Arthur Dent' }).then(res) { .. })

crud.get('articles', { 
  category: 'cool', 
  where: [
    { published_date: { gte: '2019-04-18' }}, 
    { title: { like: '%crudder%' }},
  ]}, {
    fields: [
      { published_date: { date_format: [':published_date', '%W %D at %M, %Y'] }},
      title,
      content
    ], 
    orderBy: { field: 'title', order: 'asc' }, 
    limit: 10, offset: 42 
  }
}).then(res) { .. })
```

#### Not just CRUD, but a SQL "transpiler"
Besides basic CRUD operations Crudder supports a fairly large subset of [common SQL functions](/functions.md) like `replace()`, `date_format()` and so on, along with all the classic SQL expressions such as `not like %a%`, `between x and y`  etc.  Crudder insert "polyfills" when the underlying DBMS not support a SQL function or expression (example, `lpad` in SQLite); by that you dont have to worry about the syntax or function coverage by the DBMS. you are using.  And you can write the exact same JS to different databases and get the same, ***expected*** result. Run the [test suite](test/) up against your local version of MySQL, PostgreSQL or SQLite to see this in practice, 

Furthermore, Crudder experiment with **Models** and **encryption**. You can build Models with cache and **hasOne** / **hasMany** relationships; and you can **encrypt** all responses passed from the server to prevent lurking or copying of your precious data.


# :warning: 
**VERY IMPORTANT**: Crudder is a powerful tool that literally facilitate a backdoor to your database. If you plan to use Crudder on pages with public access, you must carefully read and understand the guidelines and principles in [**SECURITY.md**](SECURITY.md).

### Learn to use

1. Try out the [demos](/demos/)
1. Run the [test suite](/test/) and look in the test scripts
3. Read [manual.md](manual.md) which cover the basic CRUD operations, how to create complex getters and more.
4. Read [models.md](models.md) which explain crudder's simple Models concept in details. 
5. Read [encryption.md](encryption.md) which describe how crudder's encryption work in practice.
6. Read [SECURITY.md](SECURITY.md) *again*, so you can see if you not missed something the first time :smile:


### Support & feedback
Please report any bug, "feature", unexpected behaviour etc. under issues.  I will carefully try to solve issues as fast as possible.  If you have any good ideas or requests, file them under issues as well. Anyone are welcome to contribute; I have no plan or scheme yet for PR's, if you should want to do a PR feel free to do it, and I will look into it.

### Versioning
Crudder will follow the [semver 2 scheme](https://semver.org/). At this "final RC" stage there is no plan for backwards incompatible development or changes to the "core", only additions and bugfixes.  Not even considering the perspectives for the "TODO"-list below. In a version reference a `"*"` should be safe.

### TODO
This is some old but very useful code that now have been streamlined and tested. It is time to go beyond the oldschool LAMP stack.  There are considerations for (or ongoing development for) :

- More and even more testing
- Implement more SQL functions / features
- Perhaps facilitate joins and subqueries; if so: As by chained functions or objects in params?
- More DbProviders (DB2, MSSQL ..? As long it is SQL and there is a PHP module supporting the DBMS)
- Docker files for testing (combinations of Apache/Nginx/PHP/DBMS versions)
- The server scripts in other languages, Python or Go?
- es8 style JS (as standard)
- Change crypto library (as described in [encryption.md](encryption.md)


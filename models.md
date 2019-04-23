**test**

test

*test*



## Using Models 

Instead of tediously repeating the same method calls with table name, fields and so on, tables and their data can be wrapped into Model objects.  This have several advantages:

* Logic, reuseable entities of data
* Typed primitives / values, you get "42" as int `42`, timestamps as `Date()`, "1" as true `true` etc.
* Fields can have default values
* Fields can be mapped to aliases
* **hasMany** and **hasOne** relationships with other Models

Models is an opt-in feature that requires an existing crudder instance:

```javascript
var crud = new crudder( { ... } )
crudderModels(crud);
```

or

```javascript
var crud = crudderModels(new crudder({ ...  }))
```

### Model definitions
A Model is instantiated by `<instance>.Models.define(<name>, <field defintions>, <model definition>)` :

```javascript
var Users = crud.Models.define('user', {
  id: {
    type: crud.DataTypes.INT(),
    primaryKey: true
  },
  name:  type: crud.DataTypes.STRING()
}
```
Some examples of usage 

```javascript
Users.get().then(function(res) {
  res == [ 
    { id: 1, name: "Peter" },
    { id: 2, name: "Jane" },
     ...
  ]
})
Users.get({ id: 2 }).then(function(r) { })
Users.update({ id: 2, name: "Janella" }).then(function(r) { })
Users.create({ name: "Erika" }).then(function(r) { })

```

#### Field definitions

Fields can be declared simply by their type, as with name above. The predefined types are

| type        | meaning  | default |  
| ------------- |:-----|:----------:| 
<inst>.DataTypes.VARCHAR() |  basic string | 
|<inst>.DataTypes.STRING() |  Alias of VARCHAR | 
|<inst>.DataTypes.BOOL() |  Boolean, values are evaluiated to `true` or `false` | 
|<inst>.DataTypes.INT() |  Integer, values are evaluiated with `parseInt()` | 
|<inst>.DataTypes.FLOAT() |  Float, values are evaluiated with `parseFloat()` | 
|<inst>.DataTypes.TIMESTAMP()` |  Timestamps, values are returned as `Date()` | 
|<inst>.DataTypes.DATETIME() |  Alias of TIMESTAMP | 
|<inst>.DataTypes.JSON() |  Boolean, values are returned as `JSON.parse(`)| 



id: 

| property        | meaning  | default |  
| ------------- |:-----|:----------:| 
| primaryKey      |  id of the table | none (first declared field)
| type      |  Content type, INT, BOOL ...|   DataTypes.STRING
| fieldName  |  Real SQL field name| same as field property

**Model definitions:**

| property        | meaning  | default |  
| ------------- |:-----|:----------:| 
| tableName  | Real SQL table name | same as Model name
| cache    |  cache all gets for the model |  true
| relations | List of relations| none

A Model provide the same methods as the generic as the generic crudder instance, i.e. create(), insert(), read(), get(), update(), delete(), remove() and

| property        | Example   | Description |
| ------------- |:-----|:----------:| 
| Row()      |  var user = Users.Record(42) | return a single row as a Model 
| _data()      |  | return current data, i.e the reponse from the last successful operation |




#### Model relations

Let us assume the User above own some privileges and have a entry in a address table.  In SQL you would right join the address to the user and probably select privileges based on the user id. 

When using Models, first delcare the relevant models :

```
var Privileges = CRUD.Models.define('privilege', {
  id: {
    type: CRUD.DataTypes.INT(),
    primaryKey: true
  },
  user_id: {
    type: CRUD.DataTypes.INT(),
  },
  privilege: {
    type: CRUD.DataTypes.STRING(),
  }
}

var Address = CRUD.Models.define('privilege', {
  user_id: {
    type: CRUD.DataTypes.INT(),
    primaryKey: true
  },
  street: {
    type: CRUD.DataTypes.STRING(),
  },
  city: {
    type: CRUD.DataTypes.STRING(),
  }
}
```
The associatte Privileges as hasMany and Address as hasOne relationsships:

```
var Users = CRUD.Models.define('user', {
  id: {
    type: CRUD.DataTypes.INT(),
    primaryKey: true
  },
  name: {
    type: CRUD.DataTypes.STRING(),
  }
}, {
  relations: [
     { hasMany: Privileges },
     { hasOne: Address, foreignKey: 'user_id', as: 'Home' }
   ]
});
```

   ### Cache
Each model instance maintain a very simple cache; `get` requests is stored and if repeated the stored data will be returned instead of a new fetch. 

The cache speeds up the usage of `hasOne` and `hasMany` relations tremendously.  If you fetch a collection of items on pageload, and each item have relations, a lot of requests can be avoided by preparing the "worker models" upfront. 

Lets say we have a Custumer model with a hasOne relationsship to a Country model

```javascript
const Country = crud.Models.define('country', {
  code: crud.DataTypes.VARCHAR(),
   ...
})
       
const Custumer = crud.Models.define('custumer', {
  country_code: crud.DataTypes.VARCHAR(),
  ...
}, {
  relations: [
    hasOne: Country, foreignKey: 'code', key: 'country_code' }
  ]
})       
```
If we know 70% of the customers live in Peru and Bolivia, then 70% request can be avoided by 

```javascript
['pe','bo'].forEach(function(code) {
  Country.get({ code: code })
})
```
  

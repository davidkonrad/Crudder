# Security

Using a clientside JS library with power to manipulate data on the server is a major security risk. That is obvious. How to prevent that risk is up to you, the programmer. 

To prevent unauthorized use crudder is opt-in, it must be instantiated programmatically and used by reference, Also, crudder can only be instantiated once.  As we are a "native script" we will always come in front of an evil script, and the one instance clause ensure that an instance not can be violated.


## Do not declare an crudder variable in the public scope

 Like crudder itself you can use a "[revealing module](http://jargon.js.org/_glossary/REVEALING_MODULE_PATTERN.md)" pattern in your JS setup:

```javascript
function Api() {
   var crud =  new crudder({ ...})
   return {
      ...
   }
}
```
 
 You can use other patterns, but never, **ever** expose your crud instance to the public! If you are in doubt, try a 
 
 console.dir(window)
 
 If you can find your crudder variable anywhere, you have done it wrong. If the name of your variable is crud, try
 
 console.log(crud, typeof crud == 'object')
 
 If you get any other output than undefined, you have done it wrong. If you have no better idea, the best is a reavealing module pattern as above and
 
 var api = new Api();
 
## Always pass crudder instances as arguments
 
 If you need to work on a table (i.e. use an crudder instance) never copy your crudder instance to a variable. Do not believe that a "var x = crud ever is forgotten, it is not, even if you delete the variable, it can a million times be picked up by evil scripting. Instead, always pass the crudder instance as argument
 
 Nogo:
 var my_global_crud_variable;
 var delete = function(id) {
   my_global_crud_variable.delete('user', { id: id })  //the crud variable should not be accessible
 }
 
 That could be called after a click on a button that hold the id as attribute. Instead of 
 Instead:
 var delete = frunction(crud, id) {
   crud.delete('user', { id: id })  //the crud variable should not be accessible
 }
 
 The difference is everything. You call a function which passes a enclosed instance to the outside. But you 
 Taht can seem weird, but everything must go 
 
 
 
 
 
 
 
   
 var crud = 
 
 
 .  declare it as variable 
To be short, this pattern mimics private and public methods in an OOP language. ensures that  crud The most important is, that you never expose the crudder instance to the public. 
 
 
 
 
 
 If you somehow can access the variables 
 
        

 Furthermore, you must follow these rules:

1. Never declare your crudder instance global or in the window scope. Initialize your instance in a local scope (function) :

```
function Api()
  const crud = new CRUD(this, { .. } )
  ...
}
var api = new Api()
```

2. As you never should make an crudder instance public you should never declare functions that return the instance, Instead pass the instance around as function argument.

3. Never expose or export functions that perfom any DB actions (at least not update and delete)

#### Wrong pattern
```javascript
function Api() {
  const crud = new crudder( { .. } )
  const userModel = cud.Models.define( .. )
  export {
    //this function can be called from the console, if the crudder instance is global 
    deleteUser: function(id) {  
      crud.delete('user', { id: id }) 
    },
    //by userModel you can call create, read, update, delete  also from the console...
    users:  userModel,
  }
}
```
#### Correct pattern
```javascript

function Api() {
  const crud = new crudder( { .. } )
  const userModel = cud.Models.define( .. )
   export {
    deleteUser: function(id) {
      crud.delete('user', { id: id }) 
    },
    users: function() {
      return userModel._data 
    }  
  }
  
  function deleteUser(crud, id) {
    crud.delete('user', { id: id }) 
  }
  
}
```

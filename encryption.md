# Encryption

In modern browsers any user can hit the network tab and read whatever the server has passed back to the client.  However, data retrieved from a server can potentially be sensitive or "no need to know" for users.  To prevent users from sneak reading (or copying) your app's JSON, crudder support encryption for all getter requests, i.e. `get()`, `read()`, `getOne()`, `readOne()`, `prepared()`.

Encryption is disabled by default. Turn it on by `crudder({ .., encrypt: true, key: .. })`. The flag is global, i.e models created with the instance will be encrypted as well. 

### Encryption serverside

The JSON response is encrypted with `openssl_encrypt()` using `aes-256-cbc`. A `hash_pbkdf2()`'et secret token is used as key. Both server and client must know that key. You set the key in `server/settings.php` :

```php
$secret_token = 'my secret token';
```
 
###  Decryption clientside
 
 crudder uses `crypto-js`, so  that must be included to the page.  A reliable version of `crypto-js` that works with crudder is included in `/lib` :

```html
<script src="crudder/lib/crypto-js-3.1.9/crypto-js.js"></script>
```

The crudder instance also need to know the secret token.  You can pass it in the options :

```javascript
var crud = crudder({ .., encrypt: true, token: 'my secret token' })
```

or you can retrieve it from the server :

```javascript
crud.getToken() [ .then(function() { ... }) ]
```

Either way, some where in the JS scope (by variable, by readable source, by fetch or AJAX, you will have to expose the secret token.  There is no way around.  You can add some extra *security through obscurity* by for example base64'ing your token :

```javascript
var crud = crudder({ .., encrypt: true, token: atob('bXkgc2VjcmV0IHRva2Vu') })
```

..Or the like, but this has no real practical meaning. The crudder encryption does by the nature of the web and browsers not impermeable secure your data, but it sure does it really hard to reverse engineer.    

### What does encryption actually do?

When encryption not is enabled, you'll see a typical JSON encoded string in the response: 

```javascript
'[{"id":1,"0":1,"first_name":"Arthur","1":"Arthur","last_name":"Dent","2":"Dent","email":"arthur@hitchhiker.net","3":"arthur@hitchhiker.net"}]'
```
When encryption is turned on, you get an JSON encoded string holding encrypted data, vector and salt :

```javascript
'{"data":"qX3tFIChluXyJchKTgf96GCOXeDYAoCsIFdl3HpGMcv3J210bUxZoZA1FZBqRpfsKtT74sjAUHDsTbMwSKSxP9uU0Q24AmChlYPEvRXFqNgkhcgZj\/VregNOl8+NpcmZ1wpCvGhq4tlD3bYo+mzCQYki2i+0+T7Zm5ZmaFeNoeVpuhLgpOp4s+Gjf2Fg1PJP","iv":"aeea81eaa9469cf0be4b1f9f8f2f4052","salt":"50967eff6941dbb71756e660a7a57976e6265a4875279858c37ba3ca7adfdb9bc093114e087c95847cbfe7cb7262e1a903fd88817cf4157e6ad809a0a1f284fcd574162bd3e3fb5fa129ce2494c1b64e6cfb074809e5a1f209b239bb1387e8f9cbf1a5ba281cb3e8f2c41fddfdca41a205df5c9e7c27230d26643db76cf868cbb4ae0d26b2ab6c0895dfc92eb6bf5a7b5ff463cbdb3f538664976381872954c8612bdf35ebe24b06ae5ac07b47bca1ee91bb97d5e97b11af2d315e2028f49197b605bfbdc29d94e40bd021309d2bc581caa2c8550cf00bbdfbfb0dc89e613941fa279a30d7f6ae004008c93e65ac3853687e3149fb29b1fd2e3bf1b721ffd11e"}'
```
Happy cracking! 

### Demo
The [PostgreSQL demo](demos/postgresql/) is using encryption.

### Performance
The downside with encryption is the performance cost,  You can turn encryption on and off by 

```javascript
crud.encrypt( true | false ) 
```
And by that reduce encryption to only kick in when you want.

### :construction: NOTE :construction:

All this encryption bs is an experiment! 

* The use of `crypto-js` may look whopping, the idea is to offer "custom" encryption-methods in the future, crypto-js support all kind of encryption methods and is pluggable
* I noticed [**enigma**](https://github.com/cubbit/enigma) as a really, **really** great solution, exactly what I was looking for. Unfortunetaly I cannot get it to work (have raised issues)
* I literally do not  know anything about encryption theory. Any help or good ideas appreciated.
* It could be wonderful to find the holy grail: A totally proof of concept client side security layer. That will never happen, but ~100% could also be great.
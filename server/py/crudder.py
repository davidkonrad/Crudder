import json
import binascii
import base64
from collections import OrderedDict

# Manage core logic by this class
class Settlement :
    @staticmethod
    def default_key(d):
        result = 0
        for key, _ in d.items():
           	# Check key is integer and key is not less than result
            if(type(key) is int and key >= result) :
                # Get new key
                result = key + 1
        return result
    
#---------------------------------
# kalkicode.com 
# These methods have not been changed by our tools.
# error_reporting
# dirname
# ltrim
# rtrim
# json_last_error
# strpos
# str_replace
# preg_split
# preg_replace
# utf8_decode
# in_array
# array_search
# preg_match
# openssl_random_pseudo_bytes
# hash_pbkdf2
# openssl_encrypt
# method_exists
# call_user_func
# is_string
# array_keys
# implode
#----------------------------

#*
# * Crudder
# * @copyright Copyright (c) 2019-  D.Konrad, davidkonrad at gmail com
# * @license Licensed under the MIT License; see LICENSE
# 

#* Uncomment if you need it 

#header('Access-Control-Allow-Origin: *');
error_reporting(E_ALL);
include str(dirname(__FILE__)) + '/Symbols.php';
include str(dirname(__FILE__)) + '/Db.php';
include str(dirname(__FILE__)) + '/Prepared.php';
class Crudder (DbProvider) :
    use Prepared;
    def __init__(this,array) :
        err = parent.__construct();
        if (isset(err)) :
            print(json.dumps(err),end="");
            return;
        
        if (_SERVER['HTTP_ACCEPT'] != 'application/json, text/plain, application/crudder') :
            print(json.dumps(OrderedDict([('error','restricted')])),end="");
            return;
        
        this.table =  this.quote_char(array['__table']) if isset(array['__table']) else False;
        this.action =  array['__action'] if isset(array['__action']) else False;
        this.crypt =  array['__crypt'] if isset(array['__crypt']) else False;
        this.primary =  array['__primary'] if isset(array['__primary']) else 'id';
        this.join =  array['__join'] if isset(array['__join']) else False;
        unset(array['__table']);
        unset(array['__action']);
        unset(array['__crypt']);
        unset(array['__primary']);
        unset(array['__join']);
        unset(array['_']);
        #jQuery cache bs
        this.TABLE_PREFIX = '';
        #!!
        this.where = Symbols::$_where;
        this.process(array);
    
    def process(this,array) :
        if (this.action == 'insert') :
            this.insert(array);
        elif (this.action == 'get') :
            this.get(array);
        elif (this.action == 'delete') :
            this.delete(array);
        elif (this.action == 'update') :
            this.update(array);
        elif (this.action == 'prepared') :
            this.prepared(array);
        elif (this.action == 'describe') :
            this.describe();
        elif (this.action == 'count') :
            this.get(array, True);
        elif (this.action == 'init') :
            this.getToken();
        else :
            print(this.err(str('Not recognizeable "' + str(this.action)) + '"', 'bad request'),end="");
    
    def unQuote(this,s) :
        s = ltrim(s, "'");
        s = rtrim(s, "'");
        return s;
    
    def is_json(this,string) :
        OrderedDict(json.loads(string));
        return json_last_error() == JSON_ERROR_NONE;
    
    def toArray(this,s) :
        arr = s.split(',');
        r = '';
        for a in arr.values() : 
            if (r != '') :
                r += ',';
            
            r += str(this.s(a)) + str(this.collate);
        
        return str('(' + str(r)) + ')';
    
    def getArray(this,s) :
        a = s.split(',');
        if (len(a) <= 1) :
            a[Settlement.default_key(a)] = 'undefined';
        
        return a;
    
    #*
        #		https://www.php.net/variables.external
        #		[ (open square bracket) and ASCII 128-159 are avoided in symbol tables
        #	*
        
    def sanitizeKey(this,key) :
        if (strpos(key, '&dot;') != False) :
            key = str_replace('&dot;', '.', key);
        
        return key;
    
    #*
        #		Try to test if a condition (where clause) is all positive, i.e. "..where 1=1", "..where true" and so on.  
        #		used by delete() and update() to prevent "delete from table" by accident (or evil purpose) 
        #	*
        
    def testCondition(this,expr) :
        try :
            expr = str_replace('=', '==', expr);
            expr = str_replace(this.db_quote_char, '', expr);
            return @# eval is not directly equivalent in python
            eval(str('return ' + str(expr)) + ';');
         except Exception as e :
            return False;
        
    
    def operator(this,key, value) :
        for type,delims in Symbols.operators().items() :
            if (key[0] == delims[0] and key[len(key) - 1] == delims[1]) :
                field = key[1:1 + -1];
                if (type == 'eq') :
                    return str(str(field) + ' = ') + str(this.s(value));
                elif (type == 'not') :
                    alias = this.exprAlias(type, field, value);
                    if (alias) :
                        return alias;
                    
                    v =  Symbols::$NULL if Symbols.isNull(value) else this.s(value);
                    return str(str(field) + ' <> ') + str(v);
                elif (type == 'like') :
                    return str(str(field) + ' like ') + str(this.s(value));
                elif (type == 'notLike') :
                    alias = this.exprAlias(type, field, value);
                    return  alias if alias else str(str(field) + ' not like ') + str(this.s(value));
                elif (type == 'gte') :
                    return str(str(field) + ' >= ') + str(this.s(value));
                elif (type == 'gt') :
                    return str(str(field) + ' > ') + str(this.s(value));
                elif (type == 'lte') :
                    return str(str(field) + ' <= ') + str(this.s(value));
                elif (type == 'lt') :
                    return str(str(field) + ' < ') + str(this.s(value));
                elif (type == 'regexp') :
                    alias = this.exprAlias(type, field, value);
                    return  str(str(field) + ' regexp ') + str(this.s(value)) if alias == False else alias;
                elif (type == 'between') :
                    v = this.getArray(value);
                    return str(str(str(str(str(str(field) + ' between ') + str(this.s(v[0]))) + str(this.collate)) + ' and ') + str(this.s(v[1]))) + str(this.collate);
                elif (type == 'notBetween') :
                    v = this.getArray(value);
                    return str(str(str(str(str(str(field) + ' not between ') + str(this.s(v[0]))) + str(this.collate)) + ' and ') + str(this.s(v[1]))) + str(this.collate);
                elif (type == 'in') :
                    v = this.toArray(value, this.collate);
                    return str(str(field) + ' in ') + str(v);
                elif (type == 'notIn') :
                    v = this.toArray(value, this.collate);
                    return str(str(field) + ' not in ') + str(v);
                elif (type == 'is') :
                    return str(str(field) + ' is ') + str(value);
                elif (type == 'isNot') :
                    return str(str(field) + ' is not ') + str(value);
            
        
        
        return False;
    
    def parseJoin(this,join) :
        pattern = "/(\\^.*\\d+:=)/";
        parts = preg_split(pattern, join, -1, PREG_SPLIT_NO_EMPTY | PREG_SPLIT_DELIM_CAPTURE);
        for part in parts.values() : 
            if (part[0] == '^') :
                class =  StdClass();
                class.id = str_replace(OrderedDict([(0,'^'),(1,':'),(2,'=')]), '', part);
            else : 
                params = part.split(Symbols::$fieldSep);
                for p in params.values() : 
                    kv = p.split(Symbols::$fieldParamSep);
                    if (kv[0] == 't') :
                        class.table = kv[1];
                    
                    if (kv[0] == 'o') :
                        class.on = kv[1].split(',');
                    
                    if (kv[0] == 'f') :
                        fields = str_replace(Symbols::$joinFieldParamSep, '=', kv[1]);
                        #!!
                        this.TABLE_PREFIX = str(class.id) + '.';
                        class.fields = this.getFields(fields);
                        this.TABLE_PREFIX = '';
                    
                
                if (not isset(class.fields)) :
                    class.fields = str(', ' + str(class.id)) + '.*';
                else : 
                    fields = '';
                    prefix = str(class.id) + '.';
                    for field in class.fields.values() : 
                        fields += ', ';
                        fields +=  str(prefix) + str(field) if strpos(field, prefix) == False else field;
                    
                    class.fields = fields;
                
                type = preg_replace('/\\d+/', '', class.id);
                j = Symbols.joinType(type);
                class.SQL = str(str(str(str("\n" + str(j)) + ' ') + str(class.table)) + ' as ') + str(class.id);
                if (isset(class.on)) :
                    class.SQL += str(str(str(str(str(' on main.' + str(class.on[1])) + ' = ') + str(class.id)) + '.') + str(class.on[0])) + ' ';
                
            
        
        return  class if isset(class) else False;
    
    def getJoinParams(this) :
        joins = False;
        if (this.join) :
            joins = OrderedDict([]);
            raw = this.join.split(Symbols::$clauseSep);
            for single in raw.values() : 
                parsedJoin = this.parseJoin(single);
                if (parsedJoin) :
                    joins[Settlement.default_key(joins)] = parsedJoin;
                
            
        
        return joins;
    
    def getWhereParams(this,array) :
        r = '';
        for key,value in array.items() :
            match = False;
            value = utf8_decode(value);
            key = this.sanitizeKey(key);
            if (key[0:0 + 1] == this.where) :
                alias = key[1: ];
                test = value.split(Symbols::$clauseSep);
                # is it a func expr?
                if (len(test) == 3) :
                    func = this.matchField(test[0]);
                    func = str_replace(' as ' + str(this.quote_char(alias)), '', func);
                    expr = this.operator(test[1], test[2]);
                    expr = str_replace(alias, '', expr);
                    if (r != '') :
                        r += ' and ';
                    
                    r += str(func) + str(expr);
                else : 
                    #it is a key=value pair
                    if (r != '') :
                        r += ' and ';
                    
                    key = key[1: ];
                    match = this.operator(key, value);
                    if (match == False) :
                        r += str(str(str(key) + str(this.collate)) + '=') + str(this.s(value));
                    else : 
                        r += match;
                    
                
            
        
        
        return r;
    
    def arrayFilter(this,array, filter = OrderedDict([])) :
        r = OrderedDict([]);
        for key,value in array.items() :
            if (not in_array(key[0], filter)) :
                r[key] = value;
            
        
        
        return r;
    
    def getParams(this,array) :
        r = '';
        for key,value in array.items() :
            match = False;
            value = utf8_decode(value);
            key = this.sanitizeKey(key);
            op = array_search(key[0], Symbols.andOrWhere());
            if (op == 0) :
                if (r != '') :
                    r += ' and ';
                
                key = key[1: ];
            elif (op == 1) :
                if (r != '') :
                    r += ' or ';
                
                key = key[1: ];
            else : 
                if (r != '') :
                    r += ' and ';
                
            
            match = this.operator(key, value);
            if (match == False) :
                r += str(str(str(this.quote_char(key)) + str(this.collate)) + '=') + str(this.s(value));
            else : 
                r += match;
            
        
        
        return r;
    
    def isField(this,param) :
        return isset(param[0]) and param[0] == Symbols::$fieldIndicator;
    
    def fieldOrStr(this,param) :
        return  str(this.TABLE_PREFIX) + str(this.quote_char(param[1: ])) if this.isField(param) else this.s(param);
    
    def matchField(this,field) :
        for func,delims in Symbols.func().items() :
            if (preg_match(str(str(str(str('/\\' + str(delims[0])) + '(.*?)\\') + str(delims[1])) + str(Symbols::$fieldSep)) + '/', field, name)) :
                fieldName = this.quote_char(name[1]);
                value = str_replace(Symbols::$fieldParamParamSep, ',', field);
                value = value.split(Symbols::$fieldSep);
                if (func == 'distinct') :
                    v = value[1].split(Symbols::$fieldParamSep);
                    fieldMatch = this.matchField(v[0]);
                    fieldDef =  this.fieldOrStr(v[0]) if fieldMatch == False else fieldMatch;
                    return  str(str(str(str(func) + '(') + str(fieldDef)) + ') as ') + str(fieldName) if fieldMatch == False else fieldDef;
                elif (func == 'instr' or func == 'strcmp') :
                    v = value[1].split(Symbols::$fieldParamSep);
                    alias = this.fnAlias(func, v);
                    if (alias != False) :
                        return str(str(alias) + ' as ') + str(fieldName);
                    
                    return str(str(str(str(str(str(func) + '(') + str(this.fieldOrStr(v[0]))) + ', ') + str(this.fieldOrStr(v[1]))) + ') as ') + str(fieldName);
                elif (func == 'substr' or func == 'date' or func == 'concat') :
                    v = value[1].split(Symbols::$fieldParamSep);
                    alias = this.fnAlias(func, v);
                    if (alias != False) :
                        return str(str(alias) + ' as ') + str(fieldName);
                    
                    params = '';
                    for p in v.values() : 
                        if (params != '') :
                            params += ',';
                        
                        params += this.fieldOrStr(p);
                    
                    return str(str(str(str(func) + '(') + str(params)) + ') as ') + str(fieldName);
                elif (func == 'lpad' or func == 'rpad') :
                    v = value[1].split(Symbols::$fieldParamSep);
                    if (len(v) != 3) :
                        return '';
                        break;
                    
                    alias = this.fnAlias(func, OrderedDict([(0,this.fieldOrStr(v[0])),(1,v[1]),(2,v[2])]));
                    return  str(str(str(str(str(str(str(str(func) + '(') + str(this.fieldOrStr(v[0]))) + ', ') + str(v[1])) + ', ') + str(this.s(v[2]))) + ') as ') + str(fieldName) if alias == False else str(str(alias) + ' as ') + str(fieldName);
                elif (func == 'replace') :
                    v = value[1].split(Symbols::$fieldParamSep);
                    return str(str(str(str(str(str('replace(' + str(this.fieldOrStr(v[0]))) + ', ') + str(this.fieldOrStr(v[1]))) + ', ') + str(this.fieldOrStr(v[2]))) + ') as ') + str(fieldName);
                elif (func == 'round' or func == 'date_format' or func == 'datediff' or func == 'mod' or func == 'trim' or func == 'ltrim' or func == 'rtrim' or func == 'left' or func == 'right' or func == 'power' or func == 'sqrt' or func == 'truncate') :
                    v = value[1].split(Symbols::$fieldParamSep);
                    alias = this.fnAlias(func, v);
                    if (alias != False) :
                        return str(str(alias) + ' as ') + str(fieldName);
                    
                    param =   ', ' + str(this.s(v[1])) if not Symbols.isEmpty(v[1]) else '' if isset(v[1]) else '';
                    return str(str(str(str(str(func) + '(') + str(this.fieldOrStr(v[0]))) + str(param)) + ') as ') + str(fieldName);
                elif (func == 'date_trunc') :
                    v = value[1].split(Symbols::$fieldParamSep);
                    alias = this.fnAlias(func, v);
                    if (alias != False) :
                        return str(str(alias) + ' as ') + str(fieldName);
                    
                    datetime =  str('cast(' + str(this.fieldOrStr(v[1]))) + ' as timestamp)' if this.isField(v[1]) else 'timestamp ' + str(this.fieldOrStr(v[1]));
                    return str(str(str(str(str(str(func) + '(') + str(this.s(v[0]))) + ', ') + str(datetime)) + ') as ') + str(fieldName);
                elif (func == 'length' or func == 'char_length' or func == 'ascii' or func == 'char' or func == 'upper' or func == 'lower' or func == 'reverse' or func == 'md5' or func == 'abs' or func == 'min' or func == 'max' or func == 'sum' or func == 'floor' or func == 'ceiling' or func == 'avg' or func == 'rand' or func == 'sign' or func == 'curdate' or func == 'curtime' or func == 'minute' or func == 'hour' or func == 'year' or func == 'dayname' or func == 'day' or func == 'month' or func == 'monthname' or func == 'week' or func == 'weekday' or func == 'count' or func == 'now' or func == 'unix_timestamp') :
                    v = value[1].split(Symbols::$fieldParamSep);
                    alias = this.fnAlias(func, v);
                    if (alias != False) :
                        return str(str(alias) + ' as ') + str(fieldName);
                    
                    param =   this.fieldOrStr(v[0]) if not Symbols.isEmpty(v[0]) else '' if isset(v[0]) else '';
                    return  str(str(str(str(func) + '(') + str(param)) + ') as ') + str(fieldName) if param != '' else str(str(func) + '() as ') + str(fieldName);
                elif (func == 'as') :
                    v = value[1].split(Symbols::$fieldParamSep);
                    return str(str(this.fieldOrStr(v[0])) + ' as ') + str(fieldName);
                else :
            
        
        
        return False;
    
    def getFields(this,fields) :
        ret = OrderedDict([]);
        fields = fields.split(',');
        for field in fields.values() : 
            match = this.matchField(field);
            ret[Settlement.default_key(ret)] =  match if match else this.quote_char(field);
        
        return ret;
    
    def encrypt(this,s) :
        global token;
        salt = openssl_random_pseudo_bytes(256);
        iv = openssl_random_pseudo_bytes(16);
        #on PHP7 random_bytes() can be used instead of openssl_random_pseudo_bytes()
        #or PHP5x see https://github.com/paragonie/random_compat
        iterations = 99;
        key = hash_pbkdf2("sha512", token, salt, iterations, 64);
        encrypted_data = openssl_encrypt(s, 'aes-256-cbc', binascii.unhexlify(key), OPENSSL_RAW_DATA, iv);
        data = OrderedDict([("data",str(base64.b64encode(encrypted_data.encode("utf-8")),"utf-8")),("iv",hex(iv)),("salt",hex(salt))]);
        return json.dumps(data);
    
    def getToken(this) :
        global token;
        print(json.dumps(OrderedDict([('t', token if isset(token) else '')])),end="");
    
    @staticmethod
    def err(action, message = '') :
        err = OrderedDict([('failed',action),('message', message if message != '' else 'error')]);
        print(json.dumps(err),end="");
    
    def param(this,name, quote = False) :
        if (isset(this.array[name])) :
            return  this.s(this.array[name]) if quote == True else this.array[name];
        
        return False;
    
    def prepared(this,array) :
        func = this.un_quote_char(this.table);
        if (not method_exists(this, func)) :
            print(this.err('prepared', str(func) + ' does not exists'),end="");
            return;
        
        this.array = array;
        this.params = this.getParams(array);
        return = call_user_func(OrderedDict([(0,this),(1,func)]));
        #$return can be undefined, boolean, SQL statement, array or JSON encoded resultset
        if (return == False or return == True) :
            res = json.dumps(OrderedDict([(func,return)]));
        elif (is_string(return)) :
            if (not this.is_json(return)) :
                res = this.queryJSON(return);
            else : 
                res = return;
            
         elif (isinstance(return, OrderedDict)) :
            res = json.dumps(return);
        else : 
            res = json.dumps(OrderedDict([(func,'Not set')]));
        
        if (this.crypt) :
            res = this.encrypt(res);
        
        print(res,end="");
    
    def describe(this) :
        desc = this.desc(this.table);
        err = this.error();
        if (err != False) :
            print(json.dumps(OrderedDict([('describeError',this.error())])),end="");
            return;
        
        print( json.dumps(OrderedDict([('describeError','Empty result set')])) if desc == '[]' else desc,end="");
    
    def delete(this,array) :
        Log.debug(array);
        where = this.getWhereParams(array);
        id =  array['id'] if isset(array['id']) else False;
        if (where == '' and id == False) :
            this.err('deleteError', 'An id or a where section must be specified.');
            return;
        
        if (this.testCondition(where)) :
            this.err('deleteError', str('Aborted: "' + str_replace('"', '', where)) + '" would delete all rows.');
            return;
        
        params = this.arrayFilter(array, Symbols.andOrWhere());
        params = this.getParams(params);
        if (params != '') :
            params = ' where ' + str(params);
            if (where != '') :
                params += ' and ' + str(where);
            
        elif (where != '') :
            params = ' where ' + str(where);
        
        SQL = str('delete from ' + str(this.table)) + str(params);
        error = this.exec(SQL);
        if (error) :
            print(this.err('deleteError', error['error']),end="");
        else : 
            print(json.dumps(OrderedDict([('recordsDeleted',this.affected())])),end="");
        
    
    def insert(this,array) :
        keys = array_keys(array);
        for key in keys.values() : 
            key = this.quote_char(key);
        
        keys = str(' (' + implode(',', keys)) + ')';
        v = OrderedDict({k: v for k, v in enumerate(array.values())});
        insertValues = '';
        for value in v.values() : 
            if (insertValues != '') :
                insertValues += ', ';
            
            insertValues +=  'NULL' if value.lower() == 'null' else this.s(value);
        
        insertValues = str(' values (' + str(insertValues)) + ')';
        SQL = str(str('insert into ' + str(this.table)) + str(keys)) + str(insertValues);
        error = this.exec(SQL);
        id = this.lastInsertId(str(str(str(this.table) + '_') + str(this.primary)) + '_seq');
        if (error) :
            print(json.dumps(error),end="");
        elif (not id) :
            this.err('insertError', this.error());
        else : 
            print( json.dumps(OrderedDict([('insertRecord',id)])) if not this.insert_return_records else this.queryJSON(str(str(str(str('select * from ' + str(this.table)) + ' where ') + str(this.primary)) + ' = ') + str(id)),end="");
        
    
    def update(this,array) :
        where = this.getWhereParams(array);
        id =  array['id'] if isset(array['id']) else False;
        if (where == '' and id == False) :
            this.err('updateError', 'An id or a where section must be specified.');
            return;
        
        unset(array['id']);
        updateArray = this.arrayFilter(array, Symbols.andOrWhere());
        set = OrderedDict([]);
        for key,value in updateArray.items() :
            match = this.matchField(str(str(key) + str(Symbols::$fieldSep)) + str(value));
            if (match != False) :
                match = match.split(' as ');
                match = str(str(match[1]) + '=') + str(match[0]);
                set[Settlement.default_key(set)] = match;
            else : 
                set[Settlement.default_key(set)] = str(str(this.quote_char(key)) + '=') + str(( Symbols::$NULL if Symbols.isNull(value) else this.s(value)));
            
        
        
        update = implode(',', set);
        SQL = str('update ' + str(this.table)) + ' set ';
        if (id != False) :
            SQL += str(str(update) + ' where id=') + str(id);
        else : 
            SQL += str(str(update) + ' where ') + str(where);
        
        error = this.exec(SQL);
        if (error) :
            print(json.dumps(error),end="");
        else : 
            print(json.dumps(OrderedDict([('recordsUpdated',this.affected())])),end="");
        
    
    def get(this,array, count = False) :
        where = this.getWhereParams(array);
        limit = '';
        offset = '';
        orderBy = '';
        having = '';
        joins = this.getJoinParams();
        if (isset(array['__limit'])) :
            limit = ' limit ' + str(array['__limit']);
            unset(array['__limit']);
        
        if (isset(array['__offset'])) :
            offset = ' offset ' + str(array['__offset']);
            unset(array['__offset']);
        
        if (isset(array['__orderBy'])) :
            orderBy = ' order by ' + str(array['__orderBy']);
            unset(array['__orderBy']);
        
        if (isset(array['__groupBy'])) :
            groupBy = ' group by ' + str(array['__groupBy']);
            Log.debug(groupBy);
            unset(array['__groupBy']);
        
        #
                #		if (isset($array['__having'])) {
                #			$clause = explode('||', urldecode($array['__having']));
                #			$params = $this->getParams($clause);
                #			file_put_contents('debug.txt', 'HAVING: '.$params."\n", FILE_APPEND | LOCK_EX);		
                #			if ($params !== '') $having = 'having '.$params;
                #			unset($array['__having']);
                #		}
                #
                
        if (count == False) :
            if (isset(array['__fields'])) :
                fields = array['__fields'];
                unset(array['__fields']);
                if (joins) :
                    fa = this.getFields(fields);
                    fields = '';
                    for f in fa.values() : 
                        if (fields != '') :
                            fields += ', ';
                        
                        fields +=  'main.' + str(f) if strpos(f, '(') == False else f;
                    
                else : 
                    fields = implode(',', this.getFields(fields));
                
            else : 
                fields =  'main.*' if not not joins else '*';
            
        else : 
            unset(array['__fields']);
            fields = 'count(*) as ' + str(this.quote_char('count'));
        
        params = this.getParams(this.arrayFilter(array, OrderedDict([(0,this.where)])));
        if (where != '') :
            if (params != '') :
                params += ' and ';
            
            params += where;
        
        if (not joins) :
            if (params != '') :
                params = ' where ' + str(params);
                SQL = str(str(str('select ' + str(fields)) + ' from ') + str(this.table)) + str(params);
            else : 
                SQL = str(str('select ' + str(fields)) + ' from ') + str(this.table);
            
        else : 
            SQL = 'select ' + str(fields);
            SQL_join = '';
            for j in joins.values() : 
                SQL += j.fields;
                SQL_join += j.SQL;
            
            SQL += str(' from ' + str(this.table)) + ' as main ';
            SQL += SQL_join;
            if (params != '') :
                SQL += ' where ' + str(params);
            
        
        if (isset(groupBy)) :
            SQL += groupBy;
        
        if (count == False) :
            SQL += orderBy;
            SQL += str(limit) + str(offset);
        
        result = this.queryJSON(SQL);
        if (isinstance(result, OrderedDict)) :
            print(json.dumps(result),end="");
        else : 
            if (this.crypt) :
                result = this.encrypt(result);
            
            print( result if is_string(result) else json.dumps(result),end="");
        
    

params =  _GET if isset(_GET) and len(_GET) > 0 else _POST;
run =  Crudder(params);

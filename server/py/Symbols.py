from collections import OrderedDict
#---------------------------------
# kalkicode.com 
# These methods have not been changed by our tools.
# serialize
# define
# unserialize
# preg_replace
#----------------------------

#*
# * Crudder
# * @copyright Copyright (c) 2019-  D.Konrad, davidkonrad at gmail com
# * @license Licensed under the MIT License; see LICENSE.md
# 

#PHP < 5.5.6 does not support array constants
#That is the reason for the peculiar setup below
define('Operators', serialize(OrderedDict([('eq',OrderedDict([(0,'|'),(1,':')])),('not',OrderedDict([(0,'|'),(1,'|')])),('like',OrderedDict([(0,'{'),(1,'}')])),('notLike',OrderedDict([(0,'}'),(1,'{')])),('gte',OrderedDict([(0,'*'),(1,'(')])),('gt',OrderedDict([(0,'*'),(1,')')])),('lte',OrderedDict([(0,')'),(1,'*')])),('lt',OrderedDict([(0,'('),(1,'*')])),('regexp',OrderedDict([(0,'('),(1,')')])),('between',OrderedDict([(0,'^'),(1,'|')])),('notBetween',OrderedDict([(0,'|'),(1,'^')])),('in',OrderedDict([(0,'~'),(1,'|')])),('notIn',OrderedDict([(0,'|'),(1,'~')])),('is',OrderedDict([(0,'*'),(1,'}')])),('isNot',OrderedDict([(0,'*'),(1,'{')]))])));
define('Func', serialize(OrderedDict([('ascii',OrderedDict([(0,'|'),(1,'%')])),('char',OrderedDict([(0,'|'),(1,'>')])),('char_length',OrderedDict([(0,'|'),(1,')')])),('concat',OrderedDict([(0,'|'),(1,'!')])),('instr',OrderedDict([(0,'|'),(1,'<')])),('substr',OrderedDict([(0,'|'),(1,'*')])),('length',OrderedDict([(0,'|'),(1,'£')])),('strcmp',OrderedDict([(0,'|'),(1,'(')])),('rpad',OrderedDict([(0,'|'),(1,'-')])),('lpad',OrderedDict([(0,'|'),(1,'\\')])),('trim',OrderedDict([(0,'|'),(1,':')])),('rtrim',OrderedDict([(0,'|'),(1,'}')])),('ltrim',OrderedDict([(0,'|'),(1,'{')])),('left',OrderedDict([(0,'|'),(1,'¤')])),('right',OrderedDict([(0,'|'),(1,'@')])),('upper',OrderedDict([(0,'|'),(1,'+')])),('lower',OrderedDict([(0,'|'),(1,'&')])),('replace',OrderedDict([(0,'|'),(1,']')])),('reverse',OrderedDict([(0,'|'),(1,'$')])),('md5',OrderedDict([(0,'$'),(1,'=')])),('abs',OrderedDict([(0,'{'),(1,':')])),('min',OrderedDict([(0,'{'),(1,']')])),('max',OrderedDict([(0,'{'),(1,'$')])),('round',OrderedDict([(0,'{'),(1,'~')])),('sum',OrderedDict([(0,'{'),(1,'=')])),('floor',OrderedDict([(0,'{'),(1,'_')])),('ceiling',OrderedDict([(0,'{'),(1,'&')])),('mod',OrderedDict([(0,'{'),(1,'|')])),('avg',OrderedDict([(0,'{'),(1,'%')])),('power',OrderedDict([(0,'{'),(1,'!')])),('sqrt',OrderedDict([(0,'{'),(1,'\\')])),('truncate',OrderedDict([(0,'{'),(1,'*')])),('rand',OrderedDict([(0,'{'),(1,'<')])),('sign',OrderedDict([(0,'{'),(1,'¤')])),('curdate',OrderedDict([(0,']'),(1,'-')])),('curtime',OrderedDict([(0,']'),(1,':')])),('now',OrderedDict([(0,']'),(1,')')])),('unix_timestamp',OrderedDict([(0,']'),(1,'¤')])),('datediff',OrderedDict([(0,']'),(1,'(')])),('date_format',OrderedDict([(0,']'),(1,'}')])),('date_trunc',OrderedDict([(0,']'),(1,']')])),('date',OrderedDict([(0,']'),(1,'{')])),('hour',OrderedDict([(0,']'),(1,'&')])),('minute',OrderedDict([(0,']'),(1,'#')])),('day',OrderedDict([(0,']'),(1,'~')])),('year',OrderedDict([(0,']'),(1,'.')])),('dayname',OrderedDict([(0,']'),(1,'*')])),('month',OrderedDict([(0,']'),(1,'=')])),('monthname',OrderedDict([(0,']'),(1,'_')])),('week',OrderedDict([(0,']'),(1,'%')])),('weekday',OrderedDict([(0,']'),(1,';')])),('as',OrderedDict([(0,'='),(1,'=')])),('distinct',OrderedDict([(0,'$'),(1,'#')])),('having',OrderedDict([(0,'$'),(1,'&')])),('count',OrderedDict([(0,'$'),(1,'*')]))])));
fu11d = unserialize(Func);
define('Func_aliases', serialize(OrderedDict([('ceil',fu11d['ceiling']),('substring',fu11d['substr']),('character_length',fu11d['char_length']),('lcase',fu11d['lower']),('ucase',fu11d['upper']),('random',fu11d['rand']),('month_name',fu11d['monthname']),('current_date',fu11d['curdate']),('current_time',fu11d['curtime']),('current_timestamp',fu11d['now']),('position',fu11d['instr']),('trunc',fu11d['truncate'])])));
OperatorsU11d = unserialize(Operators);
FuncU11d = OrderedDict({**fu11d, **unserialize(Func_aliases)});
class Symbols :
    @staticmethod
    def operators() :
        global OperatorsU11d;
        return OperatorsU11d;
    
    @staticmethod
    def func() :
        global FuncU11d;
        return FuncU11d;
    
    _and = '£';
    _or = '$';
    _where = '!';
    @staticmethod
    def andOrWhere() :
        return OrderedDict([(0,self::$_and),(1,self::$_or),(2,self::$_where)]);
    
    fieldSep = ':=';
    fieldParamSep = '=:';
    joinFieldParamSep = '&';
    fieldParamParamSep = '±';
    fieldIndicator = ':';
    clauseSep = '@';
    leftjoinSep = '^';
    @staticmethod
    def joinType(type) :
        joinTypes = OrderedDict([('j','join'),('lj','left join'),('loj','left outer join'),('rj','right join'),('roj','right outer join'),('ij','inner join'),('cj','cross join'),('fj','full join'),('foj','full outer join')]);
        return  joinTypes[type] if isset(joinTypes[type]) else False;
    
    @staticmethod
    def date_func() :
        return OrderedDict([(0,'now()'),(1,'now'),(2,'current_timestamp()'),(3,'current_timestamp'),(4,'current_date()'),(5,'current_date'),(6,'curdate'),(7,'curdate()'),(8,'current_time()'),(9,'current_time'),(10,'curtime()'),(11,'localtimestamp()'),(12,'localtime()')]);
    
    NULL = 'NULL';
    @staticmethod
    def isNull(s) :
        return not isset(s) or s.lower() == 'null';
    
    @staticmethod
    def isEmpty(s) :
        return not isset(s) or s == "''" or s == '""' or s == 'NULL';
    
    @staticmethod
    def crlf(s) :
        return preg_replace('/\\s+/', ' ', s.strip());
    
    @staticmethod
    def isField(s) :
        return isset(s[0]) and s[0] == self::$fieldIndicator;
    


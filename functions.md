# SQL function compatibility table

Each DBMS has its own implementation of SQL, and those implementations vary a lot.  To ensure predictable and uniform code, Crudder support a (growing) subset of SQL functions which work the exact same way, independently of the underlying DBMS. 

This is done by tweaking / "polyfilling" the end-SQL so the desired functionalitity is achieved. By that you can use `ltrim(str, pattern)` in MySQL (not using their odd syntax), `ceiling()` in SQLite,  `weekday()` in PostgreSQL and so on.  In effect and outcome the supported functions are guaranteed to work uniformly across the different DBM'es.

The function names is a little bit MySQL-biased, but that is a mere coincidence. MySQL have borrowed a lot of generic named functions found in various other DBMS'es, while Postgre is specialized in advanced datatypes and expressions and SQLite goes toward openness and tinyness.  

Function | MySQL / MariaDB | PostgreSQL | SQLite 
:------------ | :-------------| :-------------| :-------------
abs | :heavy_check_mark:  | :heavy_check_mark:  | :heavy_check_mark: 
ascii | :heavy_check_mark:  | :heavy_check_mark:  | :heavy_check_mark: <sup>17)</sup> 
avg |  :heavy_check_mark:  |  :heavy_check_mark: <sup>1)</sup>  | :heavy_check_mark:  
ceiling |  :heavy_check_mark:  |  :heavy_check_mark:  | :heavy_check_mark: <sup>12)</sup>  
char | :heavy_check_mark:  | :heavy_check_mark: <sup>18)</sup>  | :heavy_check_mark: 
char_length | :heavy_check_mark:  | :heavy_check_mark:    | :heavy_check_mark:  <sup>2)</sup>  
concat | :heavy_check_mark: |  :heavy_check_mark:  | :heavy_check_mark: <sup>3)</sup> 
count | :heavy_check_mark:   |  :heavy_check_mark: <sup>4)</sup>  | :heavy_check_mark:  
curdate | :heavy_check_mark:  |  :heavy_check_mark:   | :heavy_check_mark: <sup>5)</sup>  
curtime | :heavy_check_mark:  |  :heavy_check_mark:    | :heavy_check_mark: <sup>6)</sup>  
date | :heavy_check_mark: <sup>7)</sup> | :heavy_check_mark: <sup>8)</sup> | :heavy_check_mark: <sup>9)</sup>  
date_format | :heavy_check_mark: |  :heavy_check_mark:  <sup>10)</sup>  | :heavy_check_mark: <sup>11)</sup>
datediff | :heavy_check_mark: | :heavy_check_mark: <sup>26)</sup>  | :heavy_check_mark: <sup>26)</sup> 
day |  :heavy_check_mark: | :heavy_check_mark: <sup>22)</sup>  | :heavy_check_mark: <sup>23)</sup>
dayname |  :heavy_check_mark: | :heavy_check_mark: <sup>24)</sup>  | :heavy_check_mark: <sup>25)</sup>
floor | :heavy_check_mark:  |  :heavy_check_mark:  | :heavy_check_mark: <sup>12)</sup>
hour |  :heavy_check_mark: | :heavy_check_mark: <sup>22)</sup>  | :heavy_check_mark: <sup>23)</sup>
instr | :heavy_check_mark:  |  :heavy_check_mark: <sup>16)</sup> | :heavy_check_mark: 
left | :heavy_check_mark: | :heavy_check_mark:   | :heavy_check_mark: <sup>31)</sup> 
length | :heavy_check_mark: |  :heavy_check_mark:   | :heavy_check_mark:
lower | :heavy_check_mark:  |  :heavy_check_mark:  | :heavy_check_mark:
lpad | :heavy_check_mark: | :heavy_check_mark:   | :heavy_check_mark: <sup>14)</sup> 
ltrim | :heavy_check_mark: <sup>13)</sup>  |  :heavy_check_mark:  | :heavy_check_mark: 
max |  :heavy_check_mark:  | :heavy_check_mark:   | :heavy_check_mark:
md5 |  :heavy_check_mark: | :heavy_check_mark:   | :heavy_check_mark: <sup>30)</sup> 
min |  :heavy_check_mark: | :heavy_check_mark:   | :heavy_check_mark:
minute |  :heavy_check_mark: | :heavy_check_mark: <sup>22)</sup>  | :heavy_check_mark: <sup>23)</sup>
mod |  :heavy_check_mark: | :heavy_check_mark:   | :heavy_check_mark: <sup>30)</sup> 
month |  :heavy_check_mark: | :heavy_check_mark: <sup>22)</sup>  | :heavy_check_mark: <sup>23)</sup>
monthname |  :heavy_check_mark: | :heavy_check_mark: <sup>24)</sup>  | :heavy_check_mark: <sup>25)</sup>
now | :heavy_check_mark:  | :heavy_check_mark:   | :heavy_check_mark: <sup>15)</sup> 
power | :heavy_check_mark: | :heavy_check_mark:   | :heavy_check_mark: <sup>27)</sup> 
rand |  :heavy_check_mark:  |  :white_check_mark:  <sup>20)</sup> | :white_check_mark: <sup>20)</sup> 
replace | :heavy_check_mark: | :heavy_check_mark:   | :heavy_check_mark: 
reverse | :heavy_check_mark: | :heavy_check_mark:   | :heavy_check_mark: <sup>19)</sup> 
right | :heavy_check_mark: | :heavy_check_mark:   | :heavy_check_mark: <sup>31)</sup> 
round | :heavy_check_mark: | :heavy_check_mark:   | :heavy_check_mark: 
rpad | :heavy_check_mark: | :heavy_check_mark:  | :heavy_check_mark: <sup>14)</sup>
rtrim | :heavy_check_mark: <sup>13)</sup>  |  :heavy_check_mark:  | :heavy_check_mark: 
sign | :heavy_check_mark: | :heavy_check_mark:  | :heavy_check_mark: <sup>30)</sup>
sqrt | :heavy_check_mark: | :heavy_check_mark:  | :heavy_check_mark: <sup>29)</sup>
substr | :heavy_check_mark: | :heavy_check_mark:   | :heavy_check_mark:
sum |  :heavy_check_mark:  |  :heavy_check_mark:  | :heavy_check_mark:
trim | :heavy_check_mark: <sup>13)</sup>  | :heavy_check_mark:  | :heavy_check_mark: 
truncate | :heavy_check_mark: | :heavy_check_mark:   | :heavy_check_mark: <sup>28)</sup>
unix_timestamp |  :heavy_check_mark: | :heavy_check_mark:  <sup>21)</sup>  | :heavy_check_mark:
upper | :heavy_check_mark: |  :heavy_check_mark:  | :heavy_check_mark:
week |  :heavy_check_mark: | :heavy_check_mark: <sup>22)</sup>  | :heavy_check_mark: <sup>23)</sup>
weekday |  :heavy_check_mark: | :heavy_check_mark: <sup>22)</sup>  | :heavy_check_mark: <sup>23)</sup>
year |  :heavy_check_mark: | :heavy_check_mark: <sup>22)</sup>  | :heavy_check_mark: <sup>23)</sup>

### Aliases

Function | Alias for 
:------------ | :-----------
ceil | ceiling
month_name | monthname
character_length | char_length
lcase | lower
ucase | upper
random | rand
current_date | curdate
current_time | curtime
current_timestamp | now
position | instr
trunc  | truncate
substring | substr


### Notes

1. Emulated with a subquery
2. Substituted with length
3. Substituted with  &#124;&#124; aggregation
4. Emulated with a subquery
5. Substituted with date('now')
6. Substituted with time('now', 'localtime')
7. date('now') substituted with curdate()
8. Substituted with to_char()
9. date() substituted with date('now', 'localtime')
10. Substituted with to_char()
11. Substituted with strftime()
12. Emulated with a cast struct
13. Tweaked to support pattern match
14. Emulated with a str_pad() &#124;&#124;  substr() struct
15. Substituted with date('now') || time('now')
16. Substituted with position..in
17. Substituted with ord()
18. Substituted with chr()
19. Substituted with PHP strrev() 
20. Does not support *seed*
21. Retrieved by using extract(epoch from ...)
22. Substituted with a extract(x from ...)
23. Substituted with a strftime()
24. Substituted with a to_char()
25. Substituted with PHP date()
26. Subtract the dates instead
27. Substituted with PHP pow() 
28. Substituted with PHP substr() 
29. Substituted with PHP sqrt()
30. Substituted with PHP function
31. substr(s,a,-b) yields the same


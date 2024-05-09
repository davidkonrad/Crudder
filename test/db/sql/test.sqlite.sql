create table test_table (
  id integer not null primary key autoincrement,
  first_name varchar(30),
  last_name varchar(30),
  int_value integer default 0,
  float_value decimal(10,2) default 0.00,
  date_value datetime default NULL
);

create table rel_table (
  id integer not null primary key autoincrement,
  table_id integer default null,
  text_value varchar(50) not null
);

create table json_table (
  id integer not null primary key autoincrement,
  table_id integer default null,
  json text not null
);

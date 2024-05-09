create table test_table (
  id serial primary key,
  first_name varchar(30) not null,
  last_name varchar(30) not null,
  int_value integer default 0,
  float_value decimal(10,2) default 0.00,
  date_value timestamp default NULL
);

create table rel_table (
  id serial primary key,
  table_id integer,
  text_value varchar(50)
);

create table json_table (
  id serial primary key,
  table_id integer,
  json text not null
);


create table test_table (
  id int(11) not null auto_increment,
  first_name varchar(30) not null,
  last_name varchar(30) not null,
  int_value int(10) default '0',
  float_value float(5,2) default '0.00',
  date_value date default null,
  primary key (id)
); 

create table rel_table (
  id int(11) not null auto_increment,
  table_id int(11) default null,
  text_value varchar(50) not null,
  primary key (id)
);

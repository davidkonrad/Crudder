#!/bin/bash 
# usage ./create-db.sh

#remove existing
rm db/crudder_test_sqlite.db

#create db
sqlite3 db/crudder_test_sqlite.db < db/sql/test.sqlite.sql

#grant access 
sudo chmod -R 777 db


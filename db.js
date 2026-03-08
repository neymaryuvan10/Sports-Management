const path = require('path');
const sqlite3 = require('sqlite3').verbose();
require('dotenv').config();

const dbPath = process.env.DB_FILE || path.join(__dirname, 'data', 'dope_sports.sqlite');
const db = new sqlite3.Database(dbPath);

function all(sql, params = []){
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if(err) return reject(err);
      resolve(rows);
    });
  });
}

function get(sql, params = []){
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if(err) return reject(err);
      resolve(row);
    });
  });
}

function run(sql, params = []){
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err){
      if(err) return reject(err);
      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

function exec(sql){
  return new Promise((resolve, reject) => {
    db.exec(sql, (err) => {
      if(err) return reject(err);
      resolve();
    });
  });
}

module.exports = { all, get, run, exec };

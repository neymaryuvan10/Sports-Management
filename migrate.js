require('dotenv').config();
const fs = require('fs');
const path = require('path');
const db = require('./db');

async function run() {
  const sqlPath = path.join(__dirname, 'migrations', 'init.sql');
  if(!fs.existsSync(sqlPath)){
    console.error('Migration file not found:', sqlPath);
    process.exit(1);
  }
  const sql = fs.readFileSync(sqlPath, 'utf8');

  const dataDir = path.join(__dirname, 'data');
  if(!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

  try{
    console.log('Running migration using sqlite3 database at', path.join(dataDir, 'dope_sports.sqlite'));
    await db.exec(sql);
    console.log('Migration finished.');
  }catch(err){
    console.error('Migration failed:', err.message || err);
    process.exit(2);
  }
}

run().catch(err=>{
  console.error(err);
  process.exit(1);
});

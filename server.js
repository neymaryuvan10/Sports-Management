require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db');
const path = require('path');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// serve static frontend
app.use(express.static(path.join(__dirname)));

// serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// configure multer for uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, 'uploads'))
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random()*1E9);
    const safe = file.originalname.replace(/[^a-z0-9\.-]/gi, '_').toLowerCase();
    cb(null, unique + '-' + safe);
  }
});
const upload = multer({ storage });

// API (SQLite)
app.get('/api/sports', async (req, res) => {
  const rows = await db.all('SELECT id, name, description, image_url FROM sports');
  res.json(rows);
});

app.get('/api/sports/:id', async (req, res) => {
  const row = await db.get('SELECT id, name, description, image_url FROM sports WHERE id = ?', [req.params.id]);
  if(!row) return res.status(404).json({error:'Not found'});
  res.json(row);
});

app.get('/api/players', async (req, res) => {
  const rows = await db.all('SELECT id, name, email, sport FROM players ORDER BY id DESC');
  res.json(rows);
});

app.post('/api/register', async (req, res) => {
  const {name, email, sport} = req.body;
  if(!name || !email || !sport) return res.status(400).json({error:'Missing fields'});
  const info = await db.run('INSERT INTO players (name, email, sport) VALUES (?,?,?)', [name, email, sport]);
  await db.run('INSERT INTO logs (type, action, metadata) VALUES (?,?,?)', ['form','register', JSON.stringify({playerId: info.lastID, name, sport})]);
  res.json({id: info.lastID});
});

app.get('/api/teams', async (req, res) => {
  const rows = await db.all('SELECT id, teamname, captain FROM teams ORDER BY id DESC');
  res.json(rows);
});

app.post('/api/teams', async (req, res) => {
  const {teamname, captain} = req.body;
  if(!teamname || !captain) return res.status(400).json({error:'Missing fields'});
  const info = await db.run('INSERT INTO teams (teamname, captain) VALUES (?,?)', [teamname, captain]);
  await db.run('INSERT INTO logs (type, action, metadata) VALUES (?,?,?)', ['form','create_team', JSON.stringify({teamId: info.lastID, teamname, captain})]);
  res.json({id: info.lastID});
});

app.post('/api/log', async (req, res) => {
  const {type, action, metadata} = req.body;
  try{
    await db.run('INSERT INTO logs (type, action, metadata) VALUES (?,?,?)', [type, action, JSON.stringify(metadata || {})]);
    res.json({ok:true});
  }catch(e){
    console.error(e);
    res.status(500).json({error:'log failed'});
  }
});

// upload image for sport
app.post('/api/upload', upload.single('image'), async (req, res) => {
  if(!req.file) return res.status(400).json({error: 'No file uploaded'});
  // return URL to uploaded file
  const url = `/uploads/${req.file.filename}`;
  res.json({url});
});

// list uploaded files
const fs = require('fs');
app.get('/api/uploads', (req, res) => {
  const dir = path.join(__dirname, 'uploads');
  try{
    if(!fs.existsSync(dir)) return res.json([]);
    const files = fs.readdirSync(dir).filter(f => /\.(png|jpe?g|gif|webp)$/i.test(f));
    const urls = files.map(f => ({name: f, url: `/uploads/${f}`}));
    res.json(urls);
  }catch(e){
    console.error('uploads list error', e);
    res.status(500).json({error:'could not list uploads'});
  }
});

// create a sport (optional image upload URL)
app.post('/api/sports', async (req, res) => {
  const {name, description, image_url} = req.body;
  if(!name) return res.status(400).json({error: 'Missing name'});
  const result = await db.run('INSERT INTO sports (name, description, image_url) VALUES (?,?,?)', [name, description || null, image_url || null]);
  res.json({id: result.lastID});
});

// simple admin check
app.get('/api/admins', async (req, res) => {
  const rows = await db.all('SELECT id, username, email FROM admins');
  res.json(rows);
});

app.listen(PORT, () => console.log(`Server listening on ${PORT}`));

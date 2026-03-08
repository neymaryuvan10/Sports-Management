-- SQLite migration for dope_sports

PRAGMA foreign_keys = ON;

-- Create tables
CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,
  password_hash TEXT,
  email TEXT
);

CREATE TABLE IF NOT EXISTS players (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  sport TEXT NOT NULL,
  created_at DATETIME DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS teams (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  teamname TEXT NOT NULL,
  captain TEXT NOT NULL,
  created_at DATETIME DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT
);

CREATE TABLE IF NOT EXISTS logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type TEXT,
  action TEXT,
  metadata TEXT,
  created_at DATETIME DEFAULT (datetime('now'))
);

-- Seed sports
INSERT INTO sports (name, description, image_url) VALUES
('Football','Football is a team sport played with 11 players. The objective is to score goals by getting the ball into the opponent''s net.','https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d'),
('Cricket','Cricket is played between two teams of 11 players. The game involves batting, bowling, and fielding to score runs.','https://images.unsplash.com/photo-1540747913346-19e32dc3e97e'),
('Basketball','Basketball is played with two teams of five players who score by shooting the ball through a hoop.','https://images.unsplash.com/photo-1546519638-68e109498ffc'),
('Tennis','Tennis is played with rackets and a ball. Players hit the ball over a net to score points.','https://images.unsplash.com/photo-1595435742656-5272d0b3fa1d'),
('Badminton','Badminton is played with a shuttlecock and rackets. It can be played as singles or doubles.','https://images.unsplash.com/photo-1521412644187-c49fa049e84d'),
('Volleyball','Volleyball is played with two teams separated by a net. Teams score by grounding the ball on the opponent''s court.','https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf');

-- Seed admin
INSERT INTO admins (username, email) VALUES ('admin','admin@example.com');

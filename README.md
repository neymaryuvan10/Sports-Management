# Dope Sports (Frontend + Node.js backend)

This project adds a Node.js (Express) backend to the provided `sportsApplication.html` frontend. The backend persists user interactions (registrations, teams, logs) and sports metadata to a MySQL database.

Quick setup

- Copy `.env.example` to `.env` and fill your DB credentials.
- Create the database and tables by running the SQL in `migrations/init.sql` (or run the statements manually).
- Install dependencies: `npm install`
- Start the server: `npm start` (or `npm run dev` with nodemon)
- Open `http://localhost:3000/sportsApplication.html` in your browser.

What changed

- `server.js` — Express server with API endpoints under `/api/*`.
- `db.js` — MySQL connection pool helper.
- `migrations/init.sql` — SQL to create DB/tables and seed sports + admin.
- Updated `sportsApplication.html` — now talks to the backend API to persist data.

Notes

- The migration file includes `CREATE DATABASE IF NOT EXISTS dope_sports;` which you can run in your MySQL client.
- For production, secure admin passwords and avoid storing plaintext secrets.

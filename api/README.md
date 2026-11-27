# Get Impeccable — Forms & Newsletter Database (PHP + MySQL)

This folder powers ALL forms and the newsletter so the organisation can
actually receive the data in a database (XAMPP / MySQL).

## What it does

- `api/submit.php`  — single endpoint that stores submissions into MySQL
- `api/db.php`      — PDO connection helper
- `api/config.php`  — database credentials + CORS settings
- `database.sql`    — creates the `get_impeccable` database and tables

Supported `type` values (sent as JSON):
`contact`, `newsletter`, `partner`, `delegate`, `donation`, `class`, `opportunity`

## Setup (XAMPP)

1. Start **Apache** and **MySQL** in the XAMPP control panel.
2. Open **phpMyAdmin** (http://localhost/phpmyadmin), click *Import*,
   choose `database.sql`, and import it. This creates the
   `get_impeccable` database and all tables.
3. Make sure the whole project stays inside your web root, e.g.:
   `C:\xampp\htdocs\Get-Impeccable-1\`
   so this API is served at:
   `http://localhost/Get-Impeccable-1/api/submit.php`
4. If your MySQL credentials differ from the defaults, edit `config.php`.

## Connecting the frontend

The frontend posts JSON to the API using `src/utils/api.js`.

- Default endpoint:
  `http://localhost/Get-Impeccable-1/api`
- To change it, either edit `DEFAULT_API_BASE` in `src/utils/api.js` or
  add a `.env` file in the project root (Vite project folder) with:
  ```
  VITE_API_BASE=http://localhost/Get-Impeccable-1/api
  ```

## CORS

`config.php` allows POSTs from common dev origins
(`http://localhost:5173`, `http://localhost`, etc.). If you run the
frontend on another origin, add it to `$allowed_origins`.

## Testing

From the project (Vite) dev server, or just in a terminal:

```
curl -X POST http://localhost/Get-Impeccable-1/api/submit.php ^
  -H "Content-Type: application/json" ^
  -d "{\"type\":\"newsletter\",\"email\":\"test@example.com\"}"
```

You should get `{"ok":true,"message":"Subscribed successfully."}`
and a new row in the `newsletter_subscribers` table.
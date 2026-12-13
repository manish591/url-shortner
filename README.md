# url-shortner

A small URL shortener API. It uses Express and the SQLite module built into Node, so it needs Node 22.5 or newer.

## Run

```bash
npm install
npm start
```

`npm run dev` restarts the server when a file changes.

## Files

- `server.js` has the routes.
- `db.js` creates the `links` table and has the three queries.

## Endpoints

| Method | Path | What it does |
| --- | --- | --- |
| POST | `/links` | Creates a short link from `{ "url": "https://..." }`. |
| GET | `/links/:code` | Returns the link and its click count. |
| GET | `/:code` | Redirects to the original URL with a 302. |

```bash
curl -X POST localhost:3000/links -H 'content-type: application/json' -d '{"url":"https://example.com"}'
```

## Environment variables

| Name | Default | Use |
| --- | --- | --- |
| `PORT` | `3000` | Port the server listens on. |
| `BASE_URL` | `http://localhost:PORT` | Prefix of the `shortUrl` in responses. |
| `DB_PATH` | `data.db` | SQLite file. |

import { randomBytes } from 'node:crypto';
import express from 'express';
import { insertLink, findLink, countClick } from './db.js';

const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

const app = express();
app.use(express.json());

// 6 random bytes give an 8 character code made of A-Z, a-z, 0-9, "-" and "_".
function newCode() {
  return randomBytes(6).toString('base64url');
}

function isHttpUrl(value) {
  try {
    const { protocol } = new URL(value);
    return protocol === 'http:' || protocol === 'https:';
  } catch {
    return false;
  }
}

// Create a short link. Body: { "url": "https://example.com" }
app.post('/links', (req, res) => {
  const url = req.body?.url;
  if (typeof url !== 'string' || !isHttpUrl(url)) {
    return res.status(400).json({ error: 'url must be a valid http or https URL' });
  }

  const code = newCode();
  insertLink(code, url);
  res.status(201).json({ code, url, shortUrl: `${BASE_URL}/${code}` });
});

// Show a link and its click count.
app.get('/links/:code', (req, res) => {
  const link = findLink(req.params.code);
  if (!link) return res.status(404).json({ error: 'link not found' });
  res.json(link);
});

// Redirect a short code to its URL.
app.get('/:code', (req, res) => {
  const link = findLink(req.params.code);
  if (!link) return res.status(404).json({ error: 'link not found' });
  countClick(link.code);
  res.redirect(302, link.url);
});

// Malformed JSON and database errors end up here.
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'request body must be valid JSON' });
  }
  console.error(err);
  res.status(500).json({ error: 'internal server error' });
});

app.listen(PORT, () => console.log(`url-shortner listening on ${BASE_URL}`));

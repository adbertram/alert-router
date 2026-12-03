import { createServer } from 'node:http';
import { routeAlert } from './router.js';

const port = Number(process.env.PORT ?? 3000);

const server = createServer((req, res) => {
  if (req.method !== 'POST' || req.url !== '/alerts') {
    res.writeHead(404).end();
    return;
  }
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    try {
      const routed = routeAlert(JSON.parse(body));
      res.writeHead(202, { 'content-type': 'application/json' });
      res.end(JSON.stringify(routed));
    } catch (error) {
      res.writeHead(400, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ error: error.message }));
    }
  });
});

server.listen(port, () => {
  console.log(`alert-router listening on port ${port}`);
});

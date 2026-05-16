const express = require('express');
const { WebSocketServer } = require('ws');
const { createServer } = require('http');
const path = require('path');

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server });

app.use(express.json());
app.use((_, res, next) => { res.header('Access-Control-Allow-Origin', '*'); res.header('Access-Control-Allow-Headers', 'Content-Type'); next(); });
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/health', (_, res) => res.json({ ok: true }));

app.post('/event', (req, res) => {
  const { type, payload } = req.body || {};
  if (!type) return res.status(400).json({ error: 'missing type' });

  const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
  const detail = payload?.tool_name || payload?.message || '';
  console.log(`[${time}] ${type}${detail ? ' — ' + detail : ''}`);

  const msg = JSON.stringify({ type, payload, ts: Date.now() });
  wss.clients.forEach(c => { if (c.readyState === 1) c.send(msg); });

  res.json({ ok: true, clients: wss.clients.size });
});

wss.on('connection', ws => {
  console.log(`[ws] client connected (${wss.clients.size} total)`);
  ws.on('close', () => console.log(`[ws] client disconnected (${wss.clients.size} total)`));
});

const PORT = process.env.PORT || 7654;
server.listen(PORT, () => console.log(`⚽ Claude FC bridge running on http://localhost:${PORT}`));

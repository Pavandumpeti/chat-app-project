const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');
const mockData = require('./mockData');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// Get list of sessions
app.get('/api/sessions', (req, res) => {
  const sessions = mockData.sessions.map(s => ({
    id: s.id,
    title: s.title || 'Untitled',
    lastUpdated: s.lastUpdated || s.createdAt
  }));
  res.json({ sessions });
});

// Create new chat session
app.get('/api/new-chat', (req, res) => {
  const id = nanoid(10);
  const newSession = {
    id,
    title: 'New Chat',
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toISOString(),
    messages: [
      { role: 'system', text: 'Session created.' }
    ]
  };
  mockData.sessions.unshift(newSession);
  res.json({ sessionId: id, session: newSession });
});

// Fetch session history
app.get('/api/session/:id', (req, res) => {
  const id = req.params.id;
  const session = mockData.sessions.find(s => s.id === id);
  if (!session) return res.status(404).json({ error: 'Session not found' });
  res.json({ session });
});

// Ask question in session - returns mock structured response and appends to session
app.post('/api/chat/:id', (req, res) => {
  const id = req.params.id;
  const { question } = req.body || {};
  const session = mockData.sessions.find(s => s.id === id);
  if (!session) return res.status(404).json({ error: 'Session not found' });

  const answer = {
    text: `Mock answer for: "${question}"`,
    table: {
      columns: ['Metric', 'Value', 'Notes'],
      rows: [
        ['Response Length', String( (question||'').length ), 'characters'],
        ['Random Score', (Math.random()*100).toFixed(2), '0-100'],
        ['Timestamp', new Date().toISOString(), 'server time']
      ]
    },
    meta: { answeredAt: new Date().toISOString() }
  };

  session.messages.push({ role: 'user', text: question, createdAt: new Date().toISOString() });
  session.messages.push({ role: 'assistant', ...answer, createdAt: new Date().toISOString() });
  session.lastUpdated = new Date().toISOString();

  res.json(answer);
});

app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`);
});

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const babyPath = path.join(DATA_DIR, 'baby.json');
const rulesPath = path.join(DATA_DIR, 'rules.json');
const notesPath = path.join(DATA_DIR, 'notes.json');

function ensureDataFile(filePath, defaultData) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2), 'utf8');
  }
}

ensureDataFile(babyPath, {
  name: '宝宝',
  avatar: '',
  birthDate: '',
  birthHeight: '',
  birthWeight: '',
  intro: ''
});
ensureDataFile(rulesPath, []);
ensureDataFile(notesPath, []);

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/baby', (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(babyPath, 'utf8'));
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: '读取失败' });
  }
});

app.put('/api/baby', (req, res) => {
  try {
    fs.writeFileSync(babyPath, JSON.stringify(req.body, null, 2), 'utf8');
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: '保存失败' });
  }
});

app.get('/api/rules', (req, res) => {
  try {
    const list = JSON.parse(fs.readFileSync(rulesPath, 'utf8'));
    list.sort((a, b) => new Date(b.time) - new Date(a.time));
    res.json(list);
  } catch (e) {
    res.status(500).json({ error: '读取失败' });
  }
});

app.post('/api/rules', (req, res) => {
  try {
    const list = JSON.parse(fs.readFileSync(rulesPath, 'utf8'));
    const item = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
      content: req.body.content || '',
      time: new Date().toISOString()
    };
    list.unshift(item);
    fs.writeFileSync(rulesPath, JSON.stringify(list, null, 2), 'utf8');
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: '添加失败' });
  }
});

app.get('/api/notes', (req, res) => {
  try {
    const list = JSON.parse(fs.readFileSync(notesPath, 'utf8'));
    list.sort((a, b) => new Date(b.time) - new Date(a.time));
    res.json(list);
  } catch (e) {
    res.status(500).json({ error: '读取失败' });
  }
});

app.post('/api/notes', (req, res) => {
  try {
    const list = JSON.parse(fs.readFileSync(notesPath, 'utf8'));
    const item = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
      content: req.body.content || '',
      time: new Date().toISOString()
    };
    list.unshift(item);
    fs.writeFileSync(notesPath, JSON.stringify(list, null, 2), 'utf8');
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: '添加失败' });
  }
});

app.listen(PORT, () => {
  console.log(`宝宝主页已启动: http://localhost:${PORT}`);
});

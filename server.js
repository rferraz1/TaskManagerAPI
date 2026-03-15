const path = require('path');
const express = require('express');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const PORT = 3000;

let tasks = [];
let nextId = 1;

function isValidStatus(status) {
  return status === 'pending' || status === 'in progress' || status === 'completed';
}

app.post('/tasks', (req, res) => {
  const { title, description = '', status = 'pending' } = req.body || {};

  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'title is required and must be a string' });
  }

  if (typeof description !== 'string') {
    return res.status(400).json({ error: 'description must be a string' });
  }

  if (!isValidStatus(status)) {
    return res.status(400).json({ error: 'status must be one of: pending, in progress, completed' });
  }

  const task = {
    id: nextId++,
    title: title.trim(),
    description: description.trim(),
    status,
    createdAt: new Date().toISOString()
  };

  tasks.push(task);
  return res.status(201).json(task);
});

app.get('/tasks', (req, res) => {
  return res.json(tasks);
});

app.get('/', (req, res) => {
  return res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: 'task not found' });
  }

  return res.json(task);
});

app.put('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: 'task not found' });
  }

  const { title, description, status } = req.body || {};

  if (title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'title must be a non-empty string' });
    }
    task.title = title.trim();
  }

  if (description !== undefined) {
    if (typeof description !== 'string') {
      return res.status(400).json({ error: 'description must be a string' });
    }
    task.description = description.trim();
  }

  if (status !== undefined) {
    if (!isValidStatus(status)) {
      return res.status(400).json({ error: 'status must be one of: pending, in progress, completed' });
    }
    task.status = status;
  }

  return res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'task not found' });
  }

  const [deleted] = tasks.splice(index, 1);
  return res.json(deleted);
});

app.listen(PORT, () => {
  console.log(`Task Manager API running on http://localhost:${PORT}`);
});

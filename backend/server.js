const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/tasks', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM tasks ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/tasks', async (req, res) => {
  const { title, description, status } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  try {
    const [result] = await db.query(
      'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)',
      [title, description || '', status || 'todo']
    );
    const [newTask] = await db.query(
      'SELECT * FROM tasks WHERE id = ?', [result.insertId]
    );
    res.status(201).json(newTask[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/tasks/:id', async (req, res) => {
  const { title, description, status } = req.body;
  try {
    await db.query(
      'UPDATE tasks SET title=?, description=?, status=? WHERE id=?',
      [title, description, status, req.params.id]
    );
    const [updated] = await db.query(
      'SELECT * FROM tasks WHERE id=?', [req.params.id]
    );
    res.json(updated[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/tasks/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM tasks WHERE id=?', [req.params.id]);
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});
const express = require('express');
const app = express();
const { Todo } = require('./models');
require('dotenv').config();

app.use(express.json());

app.get('/health', (req, res) => res.json({ ok: true }));

app.get('/todos', async (req, res) => {
  const todos = await Todo.findAll();
  res.json(todos);
});

app.post('/todos', async (req, res) => {
  const t = await Todo.create({ title: req.body.title || 'No title' });
  res.status(201).json(t);
});

app.put('/todos/:id', async (req, res) => {
  const t = await Todo.findByPk(req.params.id);
  if (!t) return res.status(404).json({ error: 'not found' });
  await t.update(req.body);
  res.json(t);
});

app.delete('/todos/:id', async (req, res) => {
  const t = await Todo.findByPk(req.params.id);
  if (!t) return res.status(404).json({ error: 'not found' });
  await t.destroy();
  res.json({ ok: true });
});

module.exports = app;

const { sequelize } = require('./models');

const PORT = process.env.PORT || 4000;

async function start() {
  await sequelize.authenticate();
  await sequelize.sync();
  app.listen(PORT, () => console.log('Server listening on', PORT));
}

if (process.env.NODE_ENV !== 'test') {
  start();
}


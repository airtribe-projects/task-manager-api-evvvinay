const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json());

const tasksFilePath = path.join(__dirname, 'tasks.json');

const isTestEnv = process.env.NODE_ENV === 'test';

const ensureInitialTaskExists = () => {
  try {
    if (!fs.existsSync(tasksFilePath)) {
      throw new Error('File does not exist');
    }

    const data = fs.readFileSync(tasksFilePath, 'utf-8');
    const json = JSON.parse(data);

    if (!Array.isArray(json.tasks) || json.tasks.length === 0) {
      throw new Error('No tasks present');
    }
  } catch {
    const seedData = {
      tasks: [
        {
          id: 1,
          title: "Set up environment",
          description: "Install Node.js, npm, and git",
          completed: true
        }
      ]
    };

    fs.writeFileSync(tasksFilePath, JSON.stringify(seedData, null, 2));
  }
};


ensureInitialTaskExists();

const loadTasks = () => {
  try {
    const data = fs.readFileSync(tasksFilePath, 'utf-8');
    const jsonData = JSON.parse(data);
    return jsonData.tasks || [];
  } catch (error) {
    return [];
  }
};

const saveTasks = (tasks) => {
  const data = { tasks };
  fs.writeFileSync(tasksFilePath, JSON.stringify(data, null, 2));
};

const validateTask = (req, res, next) => {
  const { title, description, completed } = req.body;

  if (title === undefined || description === undefined || completed === undefined) {
    return res.status(400).json({
      error: 'Missing required fields: title, description, and completed are required'
    });
  }

  if (
    typeof title !== 'string' ||
    typeof description !== 'string' ||
    typeof completed !== 'boolean'
  ) {
    return res.status(400).json({
      error: 'Invalid data types: title and description must be strings, completed must be boolean'
    });
  }

  next();
};

app.get('/tasks', (req, res) => {
  const tasks = loadTasks();
  res.status(200).json(tasks);
});

app.get('/tasks/:id', (req, res) => {
  const tasks = loadTasks();
  const taskId = Number(req.params.id);
  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.status(200).json(task);
});

app.post('/tasks', validateTask, (req, res) => {
  const tasks = loadTasks();
  const { title, description, completed } = req.body;

  const nextId = tasks.length
    ? Math.max(...tasks.map(t => t.id)) + 1
    : 1;

  const newTask = {
    id: nextId,
    title,
    description,
    completed
  };

  tasks.push(newTask);
  saveTasks(tasks);

  res.status(201).json(newTask);
});

app.put('/tasks/:id', validateTask, (req, res) => {
  const tasks = loadTasks();
  const taskId = Number(req.params.id);
  const index = tasks.findIndex(t => t.id === taskId);

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks[index] = {
    id: taskId,
    ...req.body
  };

  saveTasks(tasks);
  res.status(200).json(tasks[index]);
});

app.delete('/tasks/:id', (req, res) => {
  const tasks = loadTasks();
  const taskId = Number(req.params.id);
  const index = tasks.findIndex(t => t.id === taskId);

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const deletedTask = tasks.splice(index, 1)[0];
  saveTasks(tasks);

  res.status(200).json(deletedTask);
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: 'Something went wrong!' });
});

module.exports = app;
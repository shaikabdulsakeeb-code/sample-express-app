const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Helper to read data
const readData = () => {
  if (!fs.existsSync(DATA_FILE)) return [];
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(data || '[]');
};

// Helper to write data
const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// API Routes
app.get('/api/items', (req, res) => {
  res.json(readData());
});

app.get('/api/items/:id', (req, res) => {
  const items = readData();
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).send('Item not found');
  res.json(item);
});

app.post('/api/items', (req, res) => {
  const items = readData();
  const newItem = {
    id: items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1,
    name: req.body.name,
    description: req.body.description
  };
  items.push(newItem);
  writeData(items);
  res.status(201).json(newItem);
});

app.put('/api/items/:id', (req, res) => {
  const items = readData();
  const index = items.findIndex(i => i.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).send('Item not found');
  
  items[index] = { ...items[index], ...req.body };
  writeData(items);
  res.json(items[index]);
});

app.delete('/api/items/:id', (req, res) => {
  let items = readData();
  const itemToDelete = items.find(i => i.id === parseInt(req.params.id));
  if (!itemToDelete) return res.status(404).send('Item not found');
  
  items = items.filter(i => i.id !== parseInt(req.params.id));
  writeData(items);
  res.json(itemToDelete);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

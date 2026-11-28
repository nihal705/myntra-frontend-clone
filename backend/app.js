const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const { getStoredItems, storeItems } = require('./data/items');

const app = express();

app.use(bodyParser.json());

// CORS Middleware
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,DELETE,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// API Routes
app.get('/api/items', async (req, res) => {
  const storedItems = await getStoredItems();
  await new Promise((resolve) => setTimeout(() => resolve(), 1000));
  res.json({ items: storedItems });
});

app.get('/api/items/:id', async (req, res) => {
  const storedItems = await getStoredItems();
  const item = storedItems.find((item) => item.id === req.params.id);
  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }
  res.json({ item });
});

app.post('/api/items', async (req, res) => {
  const existingItems = await getStoredItems();
  const itemData = req.body;
  const newItem = {
    ...itemData,
    id: Math.random().toString(36).substring(2, 9),
  };
  const updatedItems = [newItem, ...existingItems];
  await storeItems(updatedItems);
  res.status(201).json({ message: 'Stored new item.', item: newItem });
});

app.delete('/api/items/:id', async (req, res) => {
  const storedItems = await getStoredItems();
  const updatedItems = storedItems.filter((item) => item.id !== req.params.id);
  await storeItems(updatedItems);
  res.json({ message: 'Item deleted successfully' });
});

app.put('/api/items/:id', async (req, res) => {
  const storedItems = await getStoredItems();
  const itemIndex = storedItems.findIndex((item) => item.id === req.params.id);
  if (itemIndex === -1) {
    return res.status(404).json({ message: 'Item not found' });
  }
  const updatedItem = { ...storedItems[itemIndex], ...req.body };
  storedItems[itemIndex] = updatedItem;
  await storeItems(storedItems);
  res.json({ message: 'Item updated successfully', item: updatedItem });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
  });
}

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
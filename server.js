require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Get all items
app.get('/api/items', (req, res) => {
  res.status(200).json({
    success: true,
    data: [
      { id: 1, name: 'Item 1', description: 'First item' },
      { id: 2, name: 'Item 2', description: 'Second item' },
      { id: 3, name: 'Item 3', description: 'Third item' }
    ]
  });
});

// Get item by ID
app.get('/api/items/:id', (req, res) => {
  const id = req.params.id;
  
  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid item ID'
    });
  }

  res.status(200).json({
    success: true,
    data: {
      id: parseInt(id),
      name: `Item ${id}`,
      description: `This is item number ${id}`
    }
  });
});

// Create new item
app.post('/api/items', (req, res) => {
  const { name, description } = req.body;

  if (!name) {
    return res.status(400).json({
      success: false,
      message: 'Name is required'
    });
  }

  res.status(201).json({
    success: true,
    data: {
      id: Math.floor(Math.random() * 1000),
      name,
      description: description || 'No description'
    }
  });
});

// Update item
app.put('/api/items/:id', (req, res) => {
  const id = req.params.id;
  const { name, description } = req.body;

  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid item ID'
    });
  }

  res.status(200).json({
    success: true,
    data: {
      id: parseInt(id),
      name: name || `Item ${id}`,
      description: description || `Updated item ${id}`
    }
  });
});

// Delete item
app.delete('/api/items/:id', (req, res) => {
  const id = req.params.id;

  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid item ID'
    });
  }

  res.status(200).json({
    success: true,
    message: `Item ${id} deleted successfully`
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = server;

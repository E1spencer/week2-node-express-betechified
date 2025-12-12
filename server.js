const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const port = process.env.PORT || 3000;
const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Serve static files from the 'public' directory
app.use(express.static('public'));

//GET request to /
app.get('/', (req, res) => {
  res.send('My Week 2 API!')
});

//POST /user
app.post('/user', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  res.send(`User ${name} with email ${email} created successfully!`);
});

//GET /user/:id
app.get('/user/:id', (req, res) => {
  const id = req.params.id;
  res.send(`Hello, User ${id}!`);
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on port ${port}`)
});

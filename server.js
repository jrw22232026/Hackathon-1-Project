const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.json({ message: 'Networking Events API is running' });
});

app.post('/api/users', async (req, res) => {
  const { name, email, experience_level, target_industries } = req.body;

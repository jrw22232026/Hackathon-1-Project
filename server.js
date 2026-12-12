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
  if (
    !name ||
    !email ||
    !experience_level ||
    !Array.isArray(target_industries) ||
    target_industries.length === 0
  ) {
    return res.status(400).json({
      error: 'Name, email, experience_level, and at least one target industry are required.',
    });
  }
  try {
    const result = await pool.query(
      `INSERT INTO users (name, email, experience_level, target_industries)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email)
       DO UPDATE SET name = $1, experience_level = $3, target_industries = $4
       RETURNING *`,
      [name, email, experience_level, target_industries]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error saving user:', err);
    res.status(500).json({ error: 'Database error saving user profile.' });
  }
});

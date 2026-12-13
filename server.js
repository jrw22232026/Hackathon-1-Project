const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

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
app.post('/api/rsvps', async (req, res) => {
    const { user_id, event_id } = req.body;

    if (!user_id || !event_id) {
        return res.status(400).json({ error: 'Both user_id and event_id are required.' });
    }

    try {
        const result = await pool.query(
            'INSERT INTO rsvps (user_id, event_id) VALUES ($1, $2) RETURNING *',
            [user_id, event_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        if (err.code === '23505') {
            return res.status(409).json({ error: 'User has already RSVPed to this event.' });
        }
        console.error('Error creating RSVP:', err);
        res.status(500).json({ error: 'Database error creating RSVP.' });
    }
});


app.get('/api/rsvps/:userId', async (req, res) => {
  const { userId } = req.params;

  if (Number.isNaN(Number(userId))) {
    return res.status(400).json({ error: 'Valid numeric userId is required.' });
  }

  try {
    const result = await pool.query(
      `SELECT rsvps.id AS rsvp_id, rsvps.status, rsvps.created_at AS rsvp_date, events.*
       FROM rsvps
       JOIN events ON rsvps.event_id = events.id
       WHERE rsvps.user_id = $1
       ORDER BY events.event_date ASC`,
      [userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching user RSVPs:', err);
    res.status(500).json({ error: 'Database error fetching saved events.' });
  }
});
app.delete('/api/rsvps/:id', async (req, res) => {
  const { id } = req.params;

  if (Number.isNaN(Number(id))) {
    return res.status(400).json({ error: 'Valid numeric RSVP id is required.' });
  }

  try {
    const result = await pool.query(
      'DELETE FROM rsvps WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'RSVP not found.' });
    }

    res.json({ message: 'RSVP canceled successfully.', deleted: result.rows[0] });
  } catch (err) {
    console.error('Error deleting RSVP:', err);
    res.status(500).json({ error: 'Database error canceling RSVP.' });
  }
});

app.get('/api/events', async (req, res) => {
     try { 
        const result = await pool.query( 
            'SELECT * FROM events ORDER BY event_date ASC' 
        ); 
        res.json(result.rows); 
    } catch (err) { 
        console.error('Error fetching events:', err); 
        res.status(500).json({ error: 'Database error fetching events.' });
     }
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

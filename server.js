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
app.get('/api/events/:id/tips', async (req, res) => {
  const { id } = req.params;

  if (Number.isNaN(Number(id))) {
    return res.status(400).json({ error: 'Valid numeric event id is required.' });
  }

  const industryTemplates = {
    biotech: {
      elevator_pitch:
        'I am a full-stack software engineer focused on building reliable web applications and clean data pipelines that help research and clinical teams turn complex biological data into clear decisions.',
      recruiter_questions: [
        'How do your engineering and wet-lab or clinical science teams collaborate on data tools?',
        'What data integrity or compliance standards do junior engineers learn early on?',
        'Are there specific internal dashboards or workflow tools your engineering team is scaling this year?',
      ],
    },
    finance: {
      elevator_pitch:
        'I am a full-stack developer who enjoys building fast, well-validated APIs and intuitive user interfaces that make financial workflows clear, accurate, and trustworthy.',
      recruiter_questions: [
        'How does your engineering team balance shipping new user features with security and reliability?',
        'What does onboarding look like for an early-career engineer joining a product squad?',
        'Which parts of your stack handle real-time transaction or analytics updates?',
      ],
    },
    marketing: {
      elevator_pitch:
        'I am a full-stack software engineer passionate about building responsive web tools and user-journey analytics that connect customer insights directly to product growth.',
      recruiter_questions: [
        'How closely do product engineers work with growth and analytics teams on experiments?',
        'What metrics or user-behavior tools are most important to your web engineering team right now?',
        'What kinds of full-stack projects do junior engineers typically own in their first 90 days?',
      ],
    },
    default: {
      elevator_pitch:
        'I am a full-stack software engineer experienced with React, Node.js, Express, and PostgreSQL, focused on building practical tools that solve real user problems.',
      recruiter_questions: [
        'What qualities help early-career engineers ramp up fastest on your team?',
        'Can you tell me about a recent full-stack feature your team shipped?',
        'What does your mentorship and code-review process look like for junior developers?',
      ],
    },
  };

  try {
    const eventResult = await pool.query('SELECT * FROM events WHERE id = $1', [id]);

    if (eventResult.rowCount === 0) {
      return res.status(404).json({ error: 'Event not found.' });
    }

    const event = eventResult.rows[0];
    const key = event.industry.toLowerCase();
    const prep = industryTemplates[key] || industryTemplates.default;

    res.json({
      event_id: event.id,
      event_title: event.title,
      industry: event.industry,
      ...prep,
    });
  } catch (err) {
    console.error('Error generating event tips:', err);
    res.status(500).json({ error: 'Database error loading networking tips.' });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

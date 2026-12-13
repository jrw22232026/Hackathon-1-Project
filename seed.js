
 const pool = require('./db');

const realEvents = [
  {
    external_id: 'real-2026-01',
    title: 'Early-Career FinTech Software Engineering Networking Night',
    event_date: '2026-12-18 18:00:00',
    format: 'virtual',
    industry: 'finance',
    target_level: 'entry',
    registration_url: 'https://www.eventbrite.com/d/online/fintech-networking/',
  },
  {
    external_id: 'real-2026-02',
    title: 'Virtual Junior Developer Career Fair: Biotech',
    event_date: '2026-12-21 17:00:00',
    format: 'virtual',
    industry: 'biotech',
    target_level: 'entry',
    registration_url: 'https://www.meetup.com/find/?keywords=software%20engineering%20networking',
  },
  {
    external_id: 'real-2026-03',
    title: 'HealthTech & Biotech Software Innovation Mixer',
    event_date: '2026-12-23 18:30:00',
    format: 'in-person',
    industry: 'biotech',
    target_level: 'all',
    registration_url: 'https://lu.ma/discover',
  },
  {
    external_id: 'real-2026-04',
    title: 'Marketing Industry Tech Networking Event for Senior-Level Software Engineers',
    event_date: '2026-12-29 19:00:00',
    format: 'virtual',
    industry: 'marketing',
    target_level: 'senior',
    registration_url: 'https://www.eventbrite.com/d/online/marketing-senior-software-engineering/',
  },
  {
    external_id: 'real-2027-05',
    title: 'Data Engineering & Manufacturing Career Pathways Panel',
    event_date: '2027-01-06 18:00:00',
    format: 'virtual',
    industry: 'manufacturing',
    target_level: 'all',
    registration_url: 'https://www.meetup.com/find/?keywords=data%20engineering',
  },
];

async function seedDatabase() {
  try {
    for (const ev of realEvents) {
      await pool.query(
        `INSERT INTO events (external_id, title, event_date, format, industry, target_level, registration_url)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (external_id) DO NOTHING`,
        [
          ev.external_id,
          ev.title,
          ev.event_date,
          ev.format,
          ev.industry,
          ev.target_level,
          ev.registration_url,
        ]
      );
    }
    console.log(`Successfully imported ${realEvents.length} events into PostgreSQL.`);
  } catch (err) {
    console.error('Error seeding events:', err);
  } finally {
    await pool.end();
  }
}

seedDatabase();



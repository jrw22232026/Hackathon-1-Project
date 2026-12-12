DROP TABLE IF EXISTS rsvps, users, events CASCADE;

CREATE TABLE events (
     id SERIAL PRIMARY KEY,
  external_id VARCHAR(255) UNIQUE,
  title VARCHAR(255) NOT NULL,
  event_date TIMESTAMP NOT NULL,
  format VARCHAR(50) DEFAULT 'virtual',
  industry VARCHAR(100) NOT NULL,
  target_level VARCHAR(50) NOT NULL,
  registration_url TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE users ()
CREATE TABLE rsvps ()

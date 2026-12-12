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
CREATE TABLE users (
     id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  experience_level VARCHAR(50) NOT NULL,
  target_industries TEXT[] NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
);
CREATE TABLE rsvps ( id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  event_id INTEGER REFERENCES events(id) ON DELETE CASCADE,
  status VARCHAR(30) DEFAULT 'registered',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (user_id, event_id)
);

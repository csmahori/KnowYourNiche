CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'student',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE student_profiles (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  full_name VARCHAR(200) NOT NULL,
  stream VARCHAR(20) NOT NULL,
  grade_percent NUMERIC(5,2) NOT NULL,
  location_country VARCHAR(80) NOT NULL,
  location_state VARCHAR(80) NOT NULL,
  location_city VARCHAR(80) NOT NULL,
  socio_economic_level VARCHAR(20),
  aspiration VARCHAR(80),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE student_interests (
  id BIGSERIAL PRIMARY KEY,
  profile_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
  interest_name VARCHAR(80) NOT NULL
);

CREATE TABLE recommendations (
  id UUID PRIMARY KEY,
  profile_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
  domain VARCHAR(120) NOT NULL,
  confidence NUMERIC(5,2) NOT NULL,
  salary_range VARCHAR(80),
  automation_risk VARCHAR(40),
  competition_intensity VARCHAR(40),
  future_outlook VARCHAR(40),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE roadmaps (
  id UUID PRIMARY KEY,
  profile_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
  top_domain VARCHAR(120) NOT NULL,
  one_year JSONB NOT NULL,
  three_year JSONB NOT NULL,
  five_year JSONB NOT NULL,
  reality_check JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

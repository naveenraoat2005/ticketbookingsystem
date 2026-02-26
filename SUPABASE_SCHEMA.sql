-- ─── Users Table ────────────────────────────────────────────────────────────
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'customer' CHECK (role IN ('admin', 'customer')),
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ─── Movies Table ───────────────────────────────────────────────────────────
CREATE TABLE movies (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  language VARCHAR(100) NOT NULL,
  genre VARCHAR(100) NOT NULL,
  rating DECIMAL(3,1) NOT NULL CHECK (rating >= 0 AND rating <= 10),
  price DECIMAL(10,2) NOT NULL CHECK (price > 0),
  image TEXT,
  emoji VARCHAR(10),
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ─── Theaters Table ─────────────────────────────────────────────────────────
CREATE TABLE theaters (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  city VARCHAR(100),
  total_seats INT NOT NULL DEFAULT 54,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ─── Shows Table (movie-theater-show time mapping) ──────────────────────────
CREATE TABLE shows (
  id BIGSERIAL PRIMARY KEY,
  movie_id BIGINT NOT NULL REFERENCES movies(id) ON DELETE CASCADE,
  theater_id BIGINT NOT NULL REFERENCES theaters(id) ON DELETE CASCADE,
  show_time VARCHAR(20) NOT NULL,
  show_date DATE NOT NULL,
  available_seats INT NOT NULL DEFAULT 54,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE(movie_id, theater_id, show_time, show_date)
);

-- ─── Movie-Theater Mapping Table ────────────────────────────────────────────
CREATE TABLE movie_theater_mapping (
  id BIGSERIAL PRIMARY KEY,
  movie_id BIGINT NOT NULL REFERENCES movies(id) ON DELETE CASCADE,
  theater_id BIGINT NOT NULL REFERENCES theaters(id) ON DELETE CASCADE,
  shows TEXT[] DEFAULT ARRAY['10:00 AM', '1:30 PM', '7:30 PM'],
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE(movie_id, theater_id)
);

-- ─── Bookings Table ─────────────────────────────────────────────────────────
CREATE TABLE bookings (
  id VARCHAR(50) PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  movie_id BIGINT NOT NULL REFERENCES movies(id) ON DELETE CASCADE,
  theater_id BIGINT NOT NULL REFERENCES theaters(id) ON DELETE CASCADE,
  show_id BIGINT REFERENCES shows(id),
  booking_date DATE NOT NULL,
  show_time VARCHAR(20) NOT NULL,
  seats TEXT[] NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'Confirmed',
  payment_method VARCHAR(50),
  qr_code TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ─── Seats Table (Optional - for pre-booked seats) ──────────────────────────
CREATE TABLE booked_seats (
  id BIGSERIAL PRIMARY KEY,
  show_id BIGINT NOT NULL REFERENCES shows(id) ON DELETE CASCADE,
  seat_number VARCHAR(10) NOT NULL,
  is_booked BOOLEAN DEFAULT TRUE,
  booking_id VARCHAR(50) REFERENCES bookings(id),
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE(show_id, seat_number)
);

-- ─── Indexes for Performance ────────────────────────────────────────────────
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_movie_id ON bookings(movie_id);
CREATE INDEX idx_bookings_theater_id ON bookings(theater_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_shows_movie_id ON shows(movie_id);
CREATE INDEX idx_shows_theater_id ON shows(theater_id);
CREATE INDEX idx_shows_show_date ON shows(show_date);
CREATE INDEX idx_movie_theater_mapping_movie_id ON movie_theater_mapping(movie_id);
CREATE INDEX idx_movie_theater_mapping_theater_id ON movie_theater_mapping(theater_id);
CREATE INDEX idx_booked_seats_show_id ON booked_seats(show_id);

-- ─── Enable Row Level Security (RLS) ────────────────────────────────────────
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- ─── RLS Policies ───────────────────────────────────────────────────────────
-- Users can only view their own profile (unless they're admin)
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (
    auth.uid() = id 
    OR 
    (SELECT role FROM users WHERE id = auth.uid()) = 'admin'
  );

-- Users can only update their own profile
CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Users can view all bookings (admin can view all, customers can view own)
CREATE POLICY "Users can view own bookings" ON bookings
  FOR SELECT USING (
    auth.uid() = user_id 
    OR 
    (SELECT role FROM users WHERE id = auth.uid()) = 'admin'
  );

-- Users can create bookings for themselves
CREATE POLICY "Users can create bookings" ON bookings
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Users can update their own bookings
CREATE POLICY "Users can update own bookings" ON bookings
  FOR UPDATE USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can view public movie and theater data
GRANT SELECT ON movies, theaters, shows, movie_theater_mapping TO authenticated;

-- Admin can manage movies and theaters
-- (This should be enforced at the application level via admin role check)

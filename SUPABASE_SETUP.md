# Supabase Setup Guide

## Step 1: Create Supabase Project

1. Go to https://supabase.com and sign up (free)
2. Create a new project with PostgreSQL database
3. Wait for the database to initialize (5-10 minutes)

## Step 2: Get Credentials

1. In Supabase Dashboard, go to **Settings → API**
2. Copy:
   - **Project URL** (starts with https://...supabase.co)
   - **anon public key** (under Project API Keys)

## Step 3: Setup Environment Variables

1. Create `.env.local` file in the project root (same level as package.json):

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key-here
```

Replace with your actual values from Step 2.

## Step 4: Create Database Tables

1. In Supabase Dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire content from `SUPABASE_SCHEMA.sql`
4. Paste it into the SQL Editor
5. Click **Run**

Wait for all tables to be created successfully.

## Step 5: Create Storage Bucket (For Movie Images)

1. Go to **Storage** in the sidebar
2. Click **Create a new bucket**
3. Name it: `movie-images`
4. Set to **Public** (so images can be displayed)
5. Click **Create bucket**

## Step 6: Setup Authentication

1. Go to **Authentication → Providers**
2. Make sure **Email** provider is enabled (default)
3. Go to **Authentication → Email Templates**
4. Configure if needed (optional)

## Step 7: Install Dependencies

Run in the project root:
```bash
npm install @supabase/supabase-js
```

## Step 8: Verify Setup

1. Start your app: `npm run dev`
2. Try registering a new user
3. Check Supabase Dashboard → **SQL Editor** → Query `SELECT * FROM users;`
4. You should see your registered user

## Troubleshooting

### "Missing Supabase environment variables"
- Make sure `.env.local` file exists in the project root
- Verify VITE_ prefix is there (not REACT_APP_)
- Restart the dev server after adding .env.local

### Cannot upload movie images
- Make sure **Storage** bucket is created and **public**
- Check RLS (Row Level Security) settings on storage

### Auth not working
- Clear localStorage and browser cache
- Make sure Email provider is enabled in Authentication
- Check browser console for error messages

## Database Structure Overview

**users** - Stores user profiles (linked to Supabase auth)
**movies** - Movie information
**theaters** - Theater information
**shows** - Specific movie showtimes at theaters
**movie_theater_mapping** - Maps movies to theaters with available show times
**bookings** - Customer ticket bookings
**booked_seats** - Individual seat bookings (optional)

## API Functions Available

### Auth Service
- `signUp({ email, password, name, role })` - Register user
- `signIn({ email, password })` - Login user
- `signOut()` - Logout user
- `getCurrentUser()` - Get logged-in user
- `getUserByEmail(email)` - Fetch user by email

### Movie Service
- `getAllMovies()` - Get all movies
- `getMovieById(id)` - Get single movie
- `addMovie(movieData)` - Admin: Add movie
- `updateMovie(id, updates)` - Admin: Update movie
- `deleteMovie(id)` - Admin: Delete movie
- `uploadMovieImage(movieId, imageFile)` - Upload poster image

### Theater Service
- `getAllTheaters()` - Get all theaters
- `getTheaterById(id)` - Get single theater
- `getTheatersForMovie(movieId)` - Get theaters showing a movie
- `addTheater(theaterData)` - Admin: Add theater
- `updateTheater(id, updates)` - Admin: Update theater
- `deleteTheater(id)` - Admin: Delete theater
- `mapMovieToTheater(movieId, theaterId, shows)` - Link movie to theater
- `removeMovieFromTheater(movieId, theaterId)` - Unlink movie from theater

### Booking Service
- `createBooking(bookingData)` - Create new booking
- `getBookingById(id)` - Get booking details
- `getUserBookings(userId)` - Get all user bookings
- `getBookedSeats(movieId, theaterId, dateStr)` - Get occupied seats
- `cancelBooking(bookingId)` - Cancel booking
- `updateBookingStatus(bookingId, status)` - Update booking status

## Next Steps

1. Update the AppContext.jsx to use Supabase auth
2. Update components to use the service functions
3. Remove hardcoded data from constants/index.js
4. Test the complete flow

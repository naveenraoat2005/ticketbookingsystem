# Supabase Integration - Complete Migration Guide

## Summary of Changes

This ticket booking system has been migrated from localStorage to Supabase. All user data, movies, theaters, and bookings are now stored in a secure, scalable database.

### What's New

1. **Cloud Database**: Replaced localStorage with Supabase PostgreSQL
2. **User Authentication**: Integrated Supabase Auth (email/password signup & login)
3. **Admin Features**: Admin can now manage movies and theaters in real-time
4. **Booking System**: Customer  bookings stored securely with full history
5. **Movie Images**: Files stored in Supabase Storage

## Files Created

### Services
- `src/services/supabaseClient.js` - Supabase client initialization
- `src/services/authService.js` - Authentication functions
- `src/services/movieService.js` - Movie CRUD operations
- `src/services/theaterService.js` - Theater CRUD operations
- `src/services/bookingService.js` - Booking management

### Configuration
- `.env.example` - Template for environment variables
- `SUPABASE_SCHEMA.sql` - Database schema (run in Supabase SQL Editor)
- `SUPABASE_SETUP.md` - Step-by-step setup guide

## Files Modified

### Authentication & Context
- `src/context/AppContext.jsx` - Updated to use Supabase auth
- `src/hooks/useAuth.js` - Updated to call Supabase auth service
- `src/components/auth/AuthModal.jsx` - Added loading states

### Components Using Images
- `src/components/admin/AdminMovieForm.jsx` - Removed emoji field
- `src/components/booking/MovieSelector.jsx` - Display movie images

### Core Utils
- `src/utils/index.js` - Updated addMovie() for unique IDs

## 🚀 Quick Start (5 Steps)

### Step 1: Create Supabase Project
1. Visit https://supabase.com
2. Sign up (free)
3. Create a new project with PostgreSQL

### Step 2: Get Credentials
In Supabase Dashboard:
1. Go to **Settings → API**
2. Copy **Project URL** and **Anon Public Key**

### Step 3: Create .env.local
Create file in project root:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Step 4: Run SQL Schema
1. In Supabase Dashboard → **SQL Editor**
2. Go to `SUPABASE_SCHEMA.sql` file in your project
3. Copy the entire content
4. Paste into SQL Editor and run

### Step 5: Create Storage Bucket
1. In Supabase → **Storage**
2. Create bucket named: `movie-images`
3. Set to **Public**

## Database Tables Overview

### users
```
id (UUID - from auth)
email
name
role ('admin' or 'customer')
created_at
updated_at
```

### movies
```
id (auto increment)
title
language
genre
rating (0-10)
price
image (URL)
emoji (optional)
created_at
updated_at
```

### theaters
```
id (auto increment)
name
location
city
total_seats
created_at
updated_at
```

### shows
```
id
movie_id
theater_id
show_time (e.g., "10:00 AM")
show_date
available_seats
```

### movie_theater_mapping
```
movie_id
theater_id
shows (array of times)
```

### bookings
```
id (custom format)
user_id
movie_id
theater_id
booking_date
show_time
seats (array)
amount
status ('Confirmed' or 'Cancelled')
payment_method
```

## API Usage Examples

### Authentication
```javascript
import { signUp, signIn, signOut, getCurrentUser } from './services/authService';

// Sign up
const { user } = await signUp({
  email: 'user@example.com',
  password: 'password123',
  name: 'John Doe',
  role: 'customer'
});

// Sign in
const { user, session } = await signIn({
  email: 'user@example.com',
  password: 'password123'
});

// Get current user
const user = await getCurrentUser();

// Sign out
await signOut();
```

### Movies
```javascript
import { 
  getAllMovies, addMovie, updateMovie, 
  deleteMovie, uploadMovieImage 
} from './services/movieService';

// Get all movies
const movies = await getAllMovies();

// Add new movie
const newMovie = await addMovie({
  title: 'Quantum Nexus',
  language: 'English',
  genre: 'Sci-Fi',
  rating: 8.5,
  price: 250,
  image: 'url-to-image'
});

// Update movie
await updateMovie(1, { 
  title: 'Updated Title',
  price: 300 
});

// Upload image
const imageUrl = await uploadMovieImage(movieId, imageFile);

// Delete movie
await deleteMovie(1);
```

### Theaters
```javascript
import {
  getAllTheaters, addTheater, getTheatersForMovie,
  mapMovieToTheater, deleteTheater
} from './services/theaterService';

// Get all theaters
const theaters = await getAllTheaters();

// Get theaters showing a movie
const theaters = await getTheatersForMovie(movieId);

// Add theater
const theater = await addTheater({
  name: 'PVR Cinemas',
  location: 'Central Area',
  city: 'Mumbai',
  total_seats: 54
});

// Map movie to theater
await mapMovieToTheater(movieId, theaterId, ['10:00 AM', '1:30 PM', '7:30 PM']);

// Delete theater
await deleteTheater(theaterId);
```

### Bookings
```javascript
import {
  createBooking, getUserBookings, getBookedSeats,
  cancelBooking, updateBookingStatus
} from './services/bookingService';

// Create booking
const booking = await createBooking({
  user_id: userId,
  movie_id: movieId,
  theater_id: theaterId,
  booking_date: '2026-02-24',
  show_time: '10:00 AM',
  seats: ['A1', 'A2'],
  amount: 500,
  payment_method: 'card'
});

// Get user bookings
const bookings = await getUserBookings(userId);

// Get booked seats for a show
const bookedSeats = await getBookedSeats(movieId, theaterId, '2026-02-24');

// Cancel booking
await cancelBooking(bookingId);

// Update status
await updateBookingStatus(bookingId, 'Cancelled');
```

## Important Notes

### Admin Setup
1. After schema is created, manually create an admin user in Supabase:
   - Email: `admin@bookmyshow.com`
   - Password: Your choice
   - Name: `Admin`
   - Role: `admin` (set in users table)

### Security (RLS)
- Row Level Security is enabled on `users` and `bookings`
- Users can only see their own data
- Update RLS policies as needed for your app

### Image Upload
- Images are stored in `movie-images` bucket
- Must be set to **Public** for direct URL access
- Supports all common image formats (jpg, png, webp, etc.)
- Max size: 1MB recommended

### Troubleshooting

**"Cannot find Supabase environment variables"**
- Check `.env.local` exists in project root
- Verify `VITE_` prefix is correct
- Restart dev server

**Auth fails with "Invalid credentials"**
- Make sure admin user was manually created in Supabase
- Check email/password are correct
- Verify Email provider is enabled in Auth settings

**Movie image upload fails**
- Ensure `movie-images` bucket exists and is Public
- Check file size < 1MB
- Verify Storage permissions in Supabase

**Cannot see bookings**
- Ensure logged-in user has correct `user_id`
- Check RLS policies allow SELECT on bookings

## Next Steps

1. ✅ Complete Supabase setup (steps 1-5 above)
2. ✅ Create admin user manually
3. ✅ Test user registration & login
4. ✅ Upload sample movies with images
5. ✅ Create theaters and map movies
6. ✅ Test booking flow end-to-end
7. Optional: Configure email verification
8. Optional: Add payment gateway integration
9. Optional: Setup automated backups

## Support Resources

- Supabase Docs: https://supabase.com/docs
- Supabase Community: https://github.com/supabase/supabase
- Project YouTube Channel: Contact your developer

## Local Development

Run the app:
```bash
npm run dev
```

The app will check for Supabase credentials in `.env.local` on startup.

If `.env.local` is missing, you'll see:
```
Missing Supabase environment variables. Check .env file.
```

## Production Deployment

Before deploying:
1. Create `.env` file with Supabase credentials (don't commit)
2. Ensure RLS policies are properly configured
3. Set up automated backups in Supabase
4. Configure custom domain if needed
5. Update Supabase project settings for production

---

**Questions or Issues?** Contact the development team or check Supabase documentation.

# 🚀 Supabase Setup - Quick Reference

## 5-Minute Setup Checklist

- [ ] Step 1: Create Supabase project at https://supabase.com
- [ ] Step 2: Copy Project URL and Anon Key from Settings → API
- [ ] Step 3: Create `.env.local` with credentials (see below)
- [ ] Step 4: Run SQL schema in Supabase SQL Editor (copy from SUPABASE_SCHEMA.sql)
- [ ] Step 5: Create `movie-images` storage bucket and set to Public
- [ ] Step 6: Manually create admin user in Supabase auth
- [ ] Step 7: npm install @supabase/supabase-js
- [ ] Step 8: npm run dev and test!

## Environment File (.env.local)

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

## Admin User

Create manually in **Supabase Dashboard → Authentication → Users**:
- Email: `admin@bookmyshow.com`
- Password: (your choice)
- Name: `Admin`
- Role: `admin` (update in users table after creation)

## Key Files

| File | Purpose |
|------|---------|
| `SUPABASE_SCHEMA.sql` | SQL to create all tables |
| `SUPABASE_SETUP.md` | Detailed setup instructions |
| `MIGRATION_GUIDE.md` | Complete reference guide |
| `.env.example` | Environment variable template |
| `src/services/` | All Supabase API functions |

## Testing the Setup

```javascript
// In browser console or test file
import { getCurrentUser } from './src/services/authService';

const user = await getCurrentUser();
console.log(user); // Should show logged-in user or null
```

## Common Errors & Solutions

| Error | Solution |
|-------|----------|
| "Missing Supabase environment variables" | Check `.env.local` exists with correct keys |
| "Invalid login credentials" | Verify admin user created in Supabase |
| "Cannot upload image" | Check `movie-images` bucket is public |
| "Auth not working" | Clear cache, restart dev server |

## Database Access

```
Supabase Dashboard → SQL Editor → "New Query"

-- View users
SELECT * FROM users;

-- View movies
SELECT * FROM movies;

-- View bookings
SELECT * FROM bookings WHERE status = 'Confirmed';
```

## After Setup

1. **Add Sample Data**: Create movies and theaters as admin
2. **Test User Flow**: Register, login, make booking
3. **Check Database**: Verify data appears in Supabase
4. **Monitor**: Watch for errors in console

## Need Help?

1. Check `SUPABASE_SETUP.md` for detailed steps
2. Check `MIGRATION_GUIDE.md` for API examples
3. Visit https://supabase.com/docs
4. Search error message in Supabase Discord

---

**Once setup is complete, the app will:**
- ✅ Store all users in Supabase Auth
- ✅ Save movies/theaters to database
- ✅ Store booking history with full customer details
- ✅ Handle user photos in cloud storage
- ✅ Auto-sync across all devices

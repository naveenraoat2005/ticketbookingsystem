# 📋 Supabase Setup Checklist - Print This!

Print this checklist and check off items as you complete them.

## Phase 1: Supabase Account (5 mins)

- [ ] Visit https://supabase.com
- [ ] Sign Up for free account  
- [ ] Verify email
- [ ] Create new project
- [ ] Wait for database initialization (5-10 mins)
- [ ] Note Project ID for later

## Phase 2: Get Credentials (2 mins)

- [ ] Open Supabase Dashboard
- [ ] Click Settings → API
- [ ] Copy Project URL
- [ ] Copy Anon Public Key  
- [ ] Save both in text editor temporarily

## Phase 3: Configure Environment (2 mins)

- [ ] Create `.env.local` in project root
- [ ] Paste this exact template:
```
VITE_SUPABASE_URL=https://your-project-url.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```
- [ ] Replace with YOUR credentials from Phase 2
- [ ] Save and close file
- [ ] **Do NOT add to git!**

## Phase 4: Create Database Tables (5 mins)

- [ ] Open Supabase Dashboard
- [ ] Click SQL Editor (left sidebar)
- [ ] Click "New Query"
- [ ] Open `SUPABASE_SCHEMA.sql` in project
- [ ] Copy ALL code from file
- [ ] Paste into SQL Editor
- [ ] Click "Run"
- [ ] Wait for "Success!" message
- [ ] Verify tables appear in left sidebar

## Phase 5: Create Storage Bucket (2 mins)

- [ ] Open Supabase Dashboard
- [ ] Click Storage (left sidebar)
- [ ] Click "Create a new bucket"
- [ ] Enter name: `movie-images`
- [ ] **Select "Public"** (very important!)
- [ ] Click "Create bucket"
- [ ] Verify bucket appears in list

## Phase 6: Create Admin User (3 mins)

- [ ] Open Supabase Dashboard
- [ ] Go to Authentication → Users
- [ ] Click "Invite"
- [ ] Email: `admin@bookmyshow.com`
- [ ] Password: (choose and write down!)
- [ ] Click "Invite user"
- [ ] Copy the invitation link
- [ ] Open private window
- [ ] Paste link and complete setup
- [ ] Sign in to verify

## Phase 7: Update Admin Role (2 mins)

- [ ] Open Supabase Dashboard  
- [ ] Click SQL Editor
- [ ] Click "New Query"
- [ ] Paste this:
```sql
UPDATE users 
SET role = 'admin' 
WHERE email = 'admin@bookmyshow.com';
```
- [ ] Click "Run"
- [ ] Verify "1 row updated" message

## Phase 8: Install Dependencies (1 min)

- [ ] Open Terminal
- [ ] Navigate to project folder
- [ ] Run: `npm install @supabase/supabase-js`
- [ ] Wait for completion
- [ ] No errors should appear

## Phase 9: Start App & Test (10 mins)

- [ ] Run: `npm run dev`
- [ ] Wait for dev server to start
- [ ] Open http://localhost:5173
- [ ] Click "Login/Register"
- [ ] Register with test account
  - Email: `test@example.com`
  - Password: `test123456`
  - Name: `Test User`
- [ ] Click "Create Account"
- [ ] Should see success toast
- [ ] You should be logged in now

## Phase 10: Verify Database (3 mins)

- [ ] Open Supabase Dashboard
- [ ] Go to SQL Editor
- [ ] Click "New Query"
- [ ] Paste: `SELECT * FROM users;`
- [ ] Click "Run"  
- [ ] You should see your test user
- [ ] Check columns: id, email, name, role

## Phase 11: Test Admin Features (5 mins)

- [ ] Logout from test user
- [ ] Login as admin: `admin@bookmyshow.com`
- [ ] Navigate to Admin page
- [ ] Try to add a movie
- [ ] Upload an image
- [ ] Click "Add Movie"
- [ ] Go back to dashboard
- [ ] Verify movie appears in listings

## Phase 12: Final Verification (2 mins)

- [ ] Check browser console (F12)
- [ ] No red error messages
- [ ] Try to book a ticket (go through flow)
- [ ] Booking should succeed
- [ ] View your bookings in Tickets page
- [ ] Should show booking from Phase 11

---

## If Something Breaks

### Error: "Missing Supabase environment variables"
- [ ] Check `.env.local` file exists  
- [ ] Verify `VITE_` prefix (not `REACT_`)
- [ ] Restart dev server (`npm run dev`)

### Error: "Cannot connect to Supabase"
- [ ] Copy exact URL from Settings → API
- [ ] Make sure no extra spaces
- [ ] Check internet connection

### Error: "Invalid email or password"
- [ ] Use exact email: `admin@bookmyshow.com`
- [ ] Make sure admin role is set (Phase 7)
- [ ] Check user exists in Auth → Users

### Error: "Cannot upload image"
- [ ] Go to Storage → movie-images
- [ ] Make sure it says "Public" next to name
- [ ] If not, click menu → Change visibility → Public

### Image doesn't show in listing
- [ ] Open browser DevTools (F12)
- [ ] Look for errors in Console
- [ ] Check image URL is valid
- [ ] Make sure bucket is Public

---

## Success Criteria

When done, you should have:
- ✅ Supabase project created
- ✅ Database tables in Supabase
- ✅ Storage bucket for images
- ✅ Admin user account
- ✅ `.env.local` configured
- ✅ Able to register new users
- ✅ Able to login
- ✅ Able to add movies (as admin)
- ✅ Able to make bookings (as customer)
- ✅ Data persists in database

---

## Time Estimate

Total time: **45 minutes to 1 hour**

Breakdown:
- Supabase setup: 15 mins
- Credentials & config: 10 mins  
- Database tables: 10 mins
- Storage bucket: 5 mins
- Admin user: 5 mins
- Install & test: 10-15 mins

---

**Stuck?**
1. Re-read the setup guide: `SUPABASE_SETUP.md`
2. Check error in browser console (F12)
3. Try clearing cache & restarting
4. See troubleshooting section above
5. Visit https://supabase.com/docs for help

**Good luck! 🚀**

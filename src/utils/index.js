import { STORAGE_KEYS, MOVIES_DB } from "../constants";

// ─── LocalStorage wrapper ────────────────────────────────────────────────────
export const storage = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage quota exceeded or unavailable – fail silently
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {}
  },
};

// ─── Date helpers ────────────────────────────────────────────────────────────

/** Returns the next `count` dates starting from today */
export function generateDates(count = 7) {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });
}

/** "Mon, 12 Feb" */
export function formatDate(date) {
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

/** "Mon" */
export function formatWeekday(date) {
  return date.toLocaleDateString("en-IN", { weekday: "short" });
}

/** "12 Feb" */
export function formatDayMonth(date) {
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

// ─── Seat helpers ────────────────────────────────────────────────────────────

/** Returns every seat ID that is already booked by persisted bookings (excludes cancelled bookings) */
export function getPersistedBookedSeats() {
  const bookings = storage.get(STORAGE_KEYS.BOOKINGS, []);
  return bookings
    .filter((b) => b.status !== "Cancelled")
    .flatMap((b) => b.seats ?? []);
}

// ─── User helpers ────────────────────────────────────────────────────────────

/** Simple email regex check */
export function isValidEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

// ─── Booking helpers ─────────────────────────────────────────────────────────

/** Build a new booking record */
export function createBooking({ movie, theater, showTime, date, seats, user }) {
  return {
    id:         "BMS" + Date.now(),
    movie:      movie.title,
    movieEmoji: movie.emoji,
    theater:    theater.name,
    date,
    showTime,
    seats:      [...seats],
    amount:     movie.price * seats.length,
    status:     "Confirmed",
    userEmail:  user.email,
    bookedAt:   new Date().toISOString(),
  };
}

/** Persist a booking and return the updated list */
export function saveBooking(booking) {
  const existing = storage.get(STORAGE_KEYS.BOOKINGS, []);
  const updated  = [...existing, booking];
  storage.set(STORAGE_KEYS.BOOKINGS, updated);
  return updated;
}

/** Cancel a booking by ID and return the updated list */
export function cancelBookingById(id) {
  const all     = storage.get(STORAGE_KEYS.BOOKINGS, []);
  const updated = all.map((b) => (b.id === id ? { ...b, status: "Cancelled" } : b));
  storage.set(STORAGE_KEYS.BOOKINGS, updated);
  return updated;
}

/** Get all bookings for a specific user email */
export function getBookingsForUser(email) {
  const all = storage.get(STORAGE_KEYS.BOOKINGS, []);
  return all.filter((b) => b.userEmail === email);
}

// ─── Admin helpers (Movies) ─────────────────────────────────────────────────

/** Get all movies (from storage or defaults) */
export function getAllMovies() {
  return storage.get(STORAGE_KEYS.MOVIES, []);
}

/** Add a new movie */
export function addMovie(movie) {
  const existing = getAllMovies();
  // Calculate ID accounting for both admin movies and default MOVIES_DB
  const adminIds = existing.map(m => m.id || 0);
  const defaultIds = MOVIES_DB.map(m => m.id || 0);
  const maxId = Math.max(0, ...adminIds, ...defaultIds);
  const newMovie = {
    id: maxId + 1,
    ...movie,
  };
  const updated = [...existing, newMovie];
  storage.set(STORAGE_KEYS.MOVIES, updated);
  return newMovie;
}

/** Update an existing movie */
export function updateMovie(id, updates) {
  const existing = getAllMovies();
  const updated = existing.map(m => (m.id === id ? { ...m, ...updates } : m));
  storage.set(STORAGE_KEYS.MOVIES, updated);
  return updated;
}

/** Delete a movie */
export function deleteMovie(id) {
  const existing = getAllMovies();
  const updated = existing.filter(m => m.id !== id);
  storage.set(STORAGE_KEYS.MOVIES, updated);
  return updated;
}

// ─── Admin helpers (Theaters) ────────────────────────────────────────────────

/** Get all theaters (from storage or defaults) */
export function getAllTheaters() {
  return storage.get(STORAGE_KEYS.THEATERS, []);
}

/** Add a new theater */
export function addTheater(theater) {
  const existing = getAllTheaters();
  const newTheater = {
    id: `t${Date.now()}`,
    ...theater,
  };
  const updated = [...existing, newTheater];
  storage.set(STORAGE_KEYS.THEATERS, updated);
  return newTheater;
}

/** Update an existing theater */
export function updateTheater(id, updates) {
  const existing = getAllTheaters();
  const updated = existing.map(t => (t.id === id ? { ...t, ...updates } : t));
  storage.set(STORAGE_KEYS.THEATERS, updated);
  return updated;
}

/** Delete a theater */
export function deleteTheater(id) {
  const existing = getAllTheaters();
  const updated = existing.filter(t => t.id !== id);
  storage.set(STORAGE_KEYS.THEATERS, updated);
  return updated;
}

// ─── Movie-Theater Mapping ──────────────────────────────────────────────────

/** Get theaters for a specific movie */
export function getTheatersForMovie(movieId) {
  const allTheaters = getAllTheaters();
  return allTheaters.filter(t => !t.movieIds || t.movieIds.includes(movieId));
}

/** Assign a theater to a movie */
export function assignTheaterToMovie(theaterId, movieId) {
  const existing = getAllTheaters();
  const updated = existing.map(t => {
    if (t.id === theaterId) {
      const movieIds = t.movieIds || [];
      if (!movieIds.includes(movieId)) {
        return { ...t, movieIds: [...movieIds, movieId] };
      }
    }
    return t;
  });
  storage.set(STORAGE_KEYS.THEATERS, updated);
  return updated;
}

/** Unassign a theater from a movie */
export function removeTheaterFromMovie(theaterId, movieId) {
  const existing = getAllTheaters();
  const updated = existing.map(t => {
    if (t.id === theaterId) {
      return { ...t, movieIds: (t.movieIds || []).filter(id => id !== movieId) };
    }
    return t;
  });
  storage.set(STORAGE_KEYS.THEATERS, updated);
  return updated;
}

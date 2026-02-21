// ─── Movies ────────────────────────────────────────────────────────────────
export const MOVIES_DB = [
  { id: 1, title: "Quantum Nexus",    language: "English", rating: 8.5, price: 250, emoji: "🚀", genre: "Sci-Fi"    },
  { id: 2, title: "Love In Paris",    language: "Hindi",   rating: 7.2, price: 220, emoji: "❤️",  genre: "Romance"  },
  { id: 3, title: "Tech Revolution",  language: "English", rating: 8.9, price: 280, emoji: "💻", genre: "Thriller"  },
  { id: 4, title: "Bharat Ke Sapne", language: "Hindi",   rating: 8.1, price: 200, emoji: "🇮🇳", genre: "Drama"    },
  { id: 5, title: "Cosmic Mystery",   language: "English", rating: 8.7, price: 300, emoji: "🌌", genre: "Mystery"   },
  { id: 6, title: "Crime No More",    language: "Hindi",   rating: 8.3, price: 240, emoji: "🔍", genre: "Crime"    },
];

// ─── Theaters per movie ID ──────────────────────────────────────────────────
export const THEATERS_DB = {
  1: [
    { id: "t1", name: "PVR Cinemas",       location: "Central Area",  shows: ["10:00 AM", "1:30 PM",  "7:30 PM"] },
    { id: "t2", name: "INOX Premium",      location: "Mall Road",     shows: ["11:00 AM", "5:00 PM",  "8:00 PM"] },
  ],
  2: [{ id: "t3", name: "PVR Central",     location: "City Center",   shows: ["10:30 AM", "1:00 PM",  "4:30 PM"] }],
  3: [{ id: "t5", name: "IMAX Theater",    location: "Downtown",      shows: ["2:00 PM",  "5:00 PM",  "8:00 PM"] }],
  4: [{ id: "t6", name: "PVR Gold",        location: "Premium Mall",  shows: ["11:00 AM", "6:00 PM"]             }],
  5: [{ id: "t7", name: "Carnival Cinemas",location: "East Plaza",    shows: ["10:00 AM", "4:00 PM"]             }],
  6: [{ id: "t8", name: "Miraj Cinemas",   location: "South City",    shows: ["11:30 AM", "2:30 PM"]             }],
};

// ─── Seat layout ────────────────────────────────────────────────────────────
export const SEAT_ROWS       = ["A", "B", "C", "D", "E", "F"];
export const SEATS_PER_ROW   = 9;

/** Seats that are pre-booked before any user action */
export const INITIALLY_BOOKED_SEATS = ["A3", "A7", "B2", "B8"];

// ─── localStorage keys ──────────────────────────────────────────────────────
export const STORAGE_KEYS = {
  USERS:        "bookmyshow_users",
  CURRENT_USER: "bookmyshow_current_user",
  BOOKINGS:     "bookmyshow_bookings",
  MOVIES:       "bookmyshow_movies",
  THEATERS:     "bookmyshow_theaters",
};

// ─── Navigation pages ───────────────────────────────────────────────────────
export const PAGES = {
  HOME:    "home",
  BOOKING: "booking",
  TICKETS: "tickets",
  ADMIN:   "admin",
};

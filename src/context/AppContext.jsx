import { createContext, useContext, useState, useCallback } from "react";
import { storage } from "../utils";
import { STORAGE_KEYS, PAGES, MOVIES_DB, THEATERS_DB } from "../constants";

// ─── Context ─────────────────────────────────────────────────────────────────
const AppContext = createContext(null);

// ─── Initialize default admin user ──────────────────────────────────────────
function initializeAdminUser() {
  const users = storage.get(STORAGE_KEYS.USERS, []);
  const adminExists = users.some((u) => u.role === "admin");
  
  if (!adminExists) {
    const adminUser = {
      id: 1,
      name: "Admin",
      email: "admin@bookmyshow.com",
      password: "admin123",
      role: "admin",
    };
    storage.set(STORAGE_KEYS.USERS, [...users, adminUser]);
  }
}

// ─── Initialize default movies and theaters ────────────────────────────────
function initializeDefaultData() {
  // Initialize default movies if none exist
  const existingMovies = storage.get(STORAGE_KEYS.MOVIES, null);
  if (!existingMovies) {
    // Don't auto-populate movies - let admin create them
    storage.set(STORAGE_KEYS.MOVIES, []);
  }

  // Initialize default theaters mapped to default movies
  const existingTheaters = storage.get(STORAGE_KEYS.THEATERS, null);
  if (!existingTheaters) {
    const defaultTheaters = [];
    
    // Create theaters from THEATERS_DB and map them to movies
    Object.entries(THEATERS_DB).forEach(([movieId, theaterList]) => {
      theaterList.forEach((theater) => {
        const existingTheater = defaultTheaters.find(t => t.id === theater.id);
        if (!existingTheater) {
          defaultTheaters.push({
            ...theater,
            movieIds: [parseInt(movieId)],
          });
        } else {
          // Add movie ID to existing theater
          if (!existingTheater.movieIds) existingTheater.movieIds = [];
          if (!existingTheater.movieIds.includes(parseInt(movieId))) {
            existingTheater.movieIds.push(parseInt(movieId));
          }
        }
      });
    });
    
    storage.set(STORAGE_KEYS.THEATERS, defaultTheaters);
  }
}

// ─── Provider ────────────────────────────────────────────────────────────────
export function AppProvider({ children }) {
  // Initialize default data on mount
  useState(() => {
    initializeAdminUser();
    initializeDefaultData();
    return null;
  });

  const [currentPage, setCurrentPage]               = useState(PAGES.HOME);
  const [currentUser, setCurrentUser]               = useState(() => storage.get(STORAGE_KEYS.CURRENT_USER, null));
  const [authOpen, setAuthOpen]                     = useState(false);
  const [loginRequiredOpen, setLoginRequiredOpen]   = useState(false);
  const [pendingMovieId, setPendingMovieId]          = useState(null);
  const [toasts, setToasts]                         = useState([]);

  // ── Toast ──────────────────────────────────────────────────────────────────
  const addToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);

  // ── Navigation ─────────────────────────────────────────────────────────────
  const navigateTo = useCallback(
    (page) => {
      const isProtected = page === PAGES.BOOKING || page === PAGES.TICKETS;
      const isAdminPage = page === PAGES.ADMIN;
      
      if (isAdminPage && (!currentUser || currentUser.role !== "admin")) {
        addToast("Admin access only", "error");
        return;
      }
      
      if (isProtected && !currentUser) {
        setLoginRequiredOpen(true);
        return;
      }
      
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [currentUser, addToast]
  );

  // ── Auth ───────────────────────────────────────────────────────────────────
  const loginUser = useCallback(
    (user, message = `Welcome, ${user.name}!`) => {
      setCurrentUser(user);
      storage.set(STORAGE_KEYS.CURRENT_USER, user);
      addToast(message, "success");
      setAuthOpen(false);
      // If a home-page movie click triggered the login flow, go to booking
      if (pendingMovieId !== null) {
        setCurrentPage(PAGES.BOOKING);
        setPendingMovieId(null);
      }
    },
    [addToast, pendingMovieId]
  );

  const logoutUser = useCallback(() => {
    setCurrentUser(null);
    storage.remove(STORAGE_KEYS.CURRENT_USER);
    setCurrentPage(PAGES.HOME);
    addToast("Logged out successfully");
  }, [addToast]);

  // ── Home-page movie click ──────────────────────────────────────────────────
  const selectMovieFromHome = useCallback(
    (movieId) => {
      if (!currentUser) {
        setPendingMovieId(movieId);
        setLoginRequiredOpen(true);
        return;
      }
      setCurrentPage(PAGES.BOOKING);
    },
    [currentUser]
  );

  return (
    <AppContext.Provider
      value={{
        // state
        currentPage,
        currentUser,
        authOpen,
        loginRequiredOpen,
        toasts,
        // actions
        navigateTo,
        loginUser,
        logoutUser,
        selectMovieFromHome,
        openAuth:             () => setAuthOpen(true),
        closeAuth:            () => setAuthOpen(false),
        closeLoginRequired:   () => setLoginRequiredOpen(false),
        openLoginRequired:    () => setLoginRequiredOpen(true),
        addToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// ─── Hook ────────────────────────────────────────────────────────────────────
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}

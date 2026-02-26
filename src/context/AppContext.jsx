import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { signOut as supabaseSignOut, getCurrentUser, onAuthStateChange } from "../services/authService";
import { PAGES } from "../constants";

// ─── Context ─────────────────────────────────────────────────────────────────
const AppContext = createContext(null);

// ─── Initialize default admin user ──────────────────────────────────────────
// Note: Create admin user manually in Supabase with role='admin'
// Email: admin@bookmyshow.com | Password: (your choice)

// ─── Provider ────────────────────────────────────────────────────────────────
export function AppProvider({ children }) {
  const [currentPage, setCurrentPage]               = useState(PAGES.HOME);
  const [currentUser, setCurrentUser]               = useState(null);
  const [isAdmin, setIsAdmin]                       = useState(false);
  const [authOpen, setAuthOpen]                     = useState(false);
  const [loginRequiredOpen, setLoginRequiredOpen]   = useState(false);
  const [pendingMovieId, setPendingMovieId]          = useState(null);
  const [toasts, setToasts]                         = useState([]);
  const [loading, setLoading]                       = useState(true);
  const [selectedMovies, setSelectedMovies]         = useState([]);

  // Check current user on mount and listen for auth changes
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await getCurrentUser();
        if (user) {
          setCurrentUser(user);
          setIsAdmin(user.role === 'admin');
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();

    // Subscribe to auth state changes
    const subscription = onAuthStateChange((user) => {
      setCurrentUser(user);
      setIsAdmin(user?.role === 'admin' ? true : false);
    });

    return () => {
      if (subscription?.unsubscribe) {
        subscription.unsubscribe();
      }
    };
  }, []);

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
      // Set isAdmin based on user role returned from auth service
      setIsAdmin(user?.role === 'admin' || user?.isAdmin === true);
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

  const logoutUser = useCallback(async () => {
    try {
      await supabaseSignOut();
      setCurrentUser(null);
      setIsAdmin(false);
      setSelectedMovies([]);
      setCurrentPage(PAGES.HOME);
      addToast("Logged out successfully");
    } catch (error) {
      addToast(error.message || "Logout failed", "error");
    }
  }, [addToast]);

  // ── Home-page movie click ──────────────────────────────────────────────────
  const selectMovieFromHome = useCallback(
    (movieId) => {
      if (!currentUser) {
        setPendingMovieId(movieId);
        setLoginRequiredOpen(true);
        return;
      }
      
      // Admins cannot book tickets
      if (currentUser.role === 'admin' || isAdmin) {
        addToast("Admins cannot book tickets", "error");
        return;
      }
      
      setCurrentPage(PAGES.BOOKING);
    },
    [currentUser, isAdmin, addToast]
  );

  return (
    <AppContext.Provider
      value={{
        // state
        currentPage,
        currentUser,
        isAdmin,
        authOpen,
        loginRequiredOpen,
        toasts,
        loading,
        selectedMovies,
        // actions
        navigateTo,
        loginUser,
        logoutUser,
        selectMovieFromHome,
        setSelectedMovies,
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

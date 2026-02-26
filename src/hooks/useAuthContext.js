import { useApp } from "../context/AppContext";

/**
 * useAuthContext Hook
 * Provides RBAC-aware user authentication information from AppContext
 * 
 * @returns {Object} Auth context with user, role, and auth state
 */
export function useAuthContext() {
  const appContext = useApp();

  if (!appContext) {
    throw new Error("useAuthContext must be used inside <AppProvider>");
  }

  const {
    currentUser,
    isAdmin,
    loading,
    loginUser,
    logoutUser,
    openAuth,
    closeAuth,
  } = appContext;

  const isLoggedIn = !!currentUser;

  return {
    // State
    currentUser,
    isAdmin,
    isLoggedIn,
    loading,
    // Actions
    loginUser,
    logoutUser,
    openAuth,
    closeAuth,
  };
}

import { useApp } from "../context/AppContext";
import { PAGES } from "../constants";

/**
 * Header Component
 * Displays user info, role badge, admin access, and auth controls
 */
export function Header() {
  const { currentUser, isAdmin, openAuth, logoutUser, navigateTo } = useApp();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo/Home */}
        <div className="flex items-center">
          <button
            onClick={() => navigateTo(PAGES.HOME)}
            className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition"
          >
            🎬 BookMyShow
          </button>
        </div>

        {/* User Section */}
        <div className="flex items-center gap-4">
          {currentUser ? (
            <>
              {/* User Info */}
              <div className="flex items-center gap-2">
                <span className="text-gray-700 font-medium">
                  {currentUser.name || currentUser.email}
                </span>
                {isAdmin && (
                  <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">
                    ADMIN
                  </span>
                )}
              </div>

              {/* Admin Panel Button */}
              {isAdmin && (
                <button
                  onClick={() => navigateTo(PAGES.ADMIN)}
                  className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded transition"
                >
                  Admin Panel
                </button>
              )}

              {/* Logout Button */}
              <button
                onClick={logoutUser}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded transition"
              >
                Logout
              </button>
            </>
          ) : (
            /* Login Button when not logged in */
            <button
              onClick={openAuth}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

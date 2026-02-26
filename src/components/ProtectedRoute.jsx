import { useApp } from "../context/AppContext";
import { StepBadge } from "./ui";

/**
 * ProtectedRoute Component
 * Checks user authentication and role before rendering child content
 * 
 * @param {React.ReactNode} children - Content to render if authorized
 * @param {string} requiredRole - Required role ('admin' or 'customer'). Optional.
 * @param {React.ReactNode} fallback - Custom fallback UI. Optional.
 */
export function ProtectedRoute({ children, requiredRole, fallback }) {
  const { currentUser, loading } = useApp();

  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <StepBadge isActive={true} step="..." />
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Not logged in
  if (!currentUser) {
    if (fallback) return fallback;
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
          <p className="text-gray-600">Please log in to access this page.</p>
        </div>
      </div>
    );
  }

  // Check role if requiredRole is specified
  if (requiredRole && currentUser.role !== requiredRole) {
    if (fallback) return fallback;
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Insufficient Permissions</h2>
          <p className="text-gray-600">
            You need {requiredRole} role to access this page. Your role: {currentUser.role}
          </p>
        </div>
      </div>
    );
  }

  // Authorized
  return children;
}

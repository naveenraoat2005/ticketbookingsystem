import { useApp } from "../../context/AppContext";
import { PAGES }  from "../../constants";

const NAV_LINKS = [
  { page: PAGES.HOME,    label: "Home"         },
  { page: PAGES.BOOKING, label: "Book Tickets" },
  { page: PAGES.TICKETS, label: "My Tickets"   },
];

const ADMIN_LINKS = [
  { page: PAGES.ADMIN, label: "Admin Panel" },
];

export default function Navbar() {
  const { currentPage, currentUser, isAdmin, navigateTo, openAuth, logoutUser } = useApp();

  return (
    <nav
      style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(255,251,245,0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        animation: "slideDown 0.4s ease-out",
      }}
    >
      <div
        style={{
          maxWidth: 1280, margin: "0 auto", padding: "0 1rem",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: 64,
        }}
      >
        {/* Logo */}
        <div
          onClick={() => navigateTo(PAGES.HOME)}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }}
        >
          <div
            style={{
              width: 40, height: 40, borderRadius: "0.5rem",
              background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "white", fontSize: "1.25rem",
            }}
          >
            🎬
          </div>
          <span style={{ fontSize: "1.25rem", fontWeight: 700 }}>
            Book<span style={{ color: "var(--primary)" }}>My</span>Show
          </span>
        </div>

        {/* Nav links */}
        <div style={{ display: "flex", gap: "0.25rem" }}>
          {NAV_LINKS.map(({ page, label }) => (
            <button
              key={page}
              onClick={() => navigateTo(page)}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "0.5rem",
                fontSize: "0.875rem", fontWeight: 500,
                border: "none", cursor: "pointer",
                transition: "all 0.2s",
                background: currentPage === page ? "var(--primary-light)" : "transparent",
                color:      currentPage === page ? "var(--primary-accent)" : "var(--muted)",
              }}
            >
              {label}
            </button>
          ))}
          
          {/* Admin link */}
          {isAdmin && ADMIN_LINKS.map(({ page, label }) => (
            <button
              key={page}
              onClick={() => navigateTo(page)}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "0.5rem",
                fontSize: "0.875rem", fontWeight: 500,
                border: "none", cursor: "pointer",
                transition: "all 0.2s",
                background: currentPage === page ? "var(--primary-light)" : "transparent",
                color:      currentPage === page ? "var(--primary-accent)" : "var(--muted)",
              }}
            >
              ⚙️ {label}
            </button>
          ))}
        </div>

        {/* Auth section */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          {!currentUser ? (
            <button
              onClick={openAuth}
              style={{
                padding: "0.625rem 1.25rem",
                borderRadius: "var(--radius)",
                background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
                color: "white", border: "none",
                fontWeight: 600, fontSize: "0.875rem",
                cursor: "pointer",
                boxShadow: "0 4px 14px hsl(24 95% 53% / 0.35)",
              }}
            >
              Login
            </button>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <div
                  style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "white", fontSize: "0.875rem",
                  }}
                >
                  👤
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
                  <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>{currentUser.name}</span>
                  {isAdmin && (
                    <span
                      style={{
                        backgroundColor: "hsl(0 84% 60%)",
                        color: "white",
                        fontSize: "0.625rem",
                        fontWeight: "bold",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "0.25rem",
                      }}
                    >
                      ADMIN
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={logoutUser}
                title="Logout"
                style={{
                  background: "transparent", border: "none",
                  cursor: "pointer", color: "var(--muted)",
                  padding: "0.5rem", borderRadius: "0.5rem",
                  transition: "all 0.2s", fontSize: "1rem",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color      = "var(--danger)";
                  e.currentTarget.style.background = "hsl(0 84% 60% / 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color      = "var(--muted)";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                🚪
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

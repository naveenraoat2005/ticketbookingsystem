import { useState } from "react";
import { useApp } from "../context/AppContext";
import AdminMovieForm from "../components/admin/AdminMovieForm";
import AdminTheaterForm from "../components/admin/AdminTheaterForm";
import AdminMovieList from "../components/admin/AdminMovieList";
import AdminTheaterList from "../components/admin/AdminTheaterList";
import AdminMovieTheaterMapping from "../components/admin/AdminMovieTheaterMapping";

export default function AdminPage() {
  const { currentUser, navigateTo } = useApp();
  const [activeTab, setActiveTab] = useState("movies");
  const [movieRefresh, setMovieRefresh] = useState(0);
  const [theaterRefresh, setTheaterRefresh] = useState(0);

  // Redirect if not admin
  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div style={{ padding: "2rem 1rem", textAlign: "center" }}>
        <h2>Access Denied</h2>
        <p>Only administrators can access this page.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem 1rem", minHeight: "calc(100vh - 64px)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "2rem", animation: "fadeIn 0.5s ease-out" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem" }}>
            ⚙️ Admin Panel
          </h1>
          <p style={{ color: "var(--muted)" }}>Manage movies and theater screens</p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem", borderBottom: "2px solid var(--border)" }}>
          <button
            onClick={() => setActiveTab("movies")}
            style={{
              padding: "1rem 1.5rem",
              borderRadius: "0.5rem 0.5rem 0 0",
              fontSize: "0.95rem", fontWeight: 600,
              border: "none", cursor: "pointer",
              background: activeTab === "movies" ? "var(--primary-light)" : "transparent",
              color: activeTab === "movies" ? "var(--primary-accent)" : "var(--muted)",
              borderBottom: activeTab === "movies" ? "3px solid var(--primary)" : "none",
              transition: "all 0.2s",
            }}
          >
            🎬 Movies
          </button>
          <button
            onClick={() => setActiveTab("theaters")}
            style={{
              padding: "1rem 1.5rem",
              borderRadius: "0.5rem 0.5rem 0 0",
              fontSize: "0.95rem", fontWeight: 600,
              border: "none", cursor: "pointer",
              background: activeTab === "theaters" ? "var(--primary-light)" : "transparent",
              color: activeTab === "theaters" ? "var(--primary-accent)" : "var(--muted)",
              borderBottom: activeTab === "theaters" ? "3px solid var(--primary)" : "none",
              transition: "all 0.2s",
            }}
          >
            🎪 Theaters
          </button>
          <button
            onClick={() => setActiveTab("mapping")}
            style={{
              padding: "1rem 1.5rem",
              borderRadius: "0.5rem 0.5rem 0 0",
              fontSize: "0.95rem", fontWeight: 600,
              border: "none", cursor: "pointer",
              background: activeTab === "mapping" ? "var(--primary-light)" : "transparent",
              color: activeTab === "mapping" ? "var(--primary-accent)" : "var(--muted)",
              borderBottom: activeTab === "mapping" ? "3px solid var(--primary)" : "none",
              transition: "all 0.2s",
            }}
          >
            🎭 Theater Mapping
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "movies" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
            <AdminMovieForm onSuccess={() => setMovieRefresh((prev) => prev + 1)} />
            <AdminMovieList refreshTrigger={movieRefresh} />
          </div>
        )}

        {activeTab === "theaters" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
            <AdminTheaterForm onSuccess={() => setTheaterRefresh((prev) => prev + 1)} />
            <AdminTheaterList refreshTrigger={theaterRefresh} />
          </div>
        )}
        {activeTab === "mapping" && (
          <div>
            <AdminMovieTheaterMapping key={movieRefresh + theaterRefresh} />
          </div>
        )}      </div>
    </div>
  );
}

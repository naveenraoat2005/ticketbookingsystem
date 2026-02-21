import { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { getAllTheaters, deleteTheater } from "../../utils";

export default function AdminTheaterList({ refreshTrigger = null }) {
  const { addToast } = useApp();
  const [theaters, setTheaters] = useState([]);

  const loadTheaters = () => {
    setTheaters(getAllTheaters());
  };

  useEffect(() => {
    loadTheaters();
  }, [refreshTrigger]);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this theater?")) return;

    try {
      deleteTheater(id);
      setTheaters((prev) => prev.filter((t) => t.id !== id));
      addToast("Theater deleted successfully", "success");
    } catch (error) {
      addToast(error.message, "error");
    }
  };

  return (
    <div
      style={{
        background: "var(--card)",
        borderRadius: "var(--radius)",
        padding: "2rem",
        boxShadow: "var(--shadow-md)",
      }}
    >
      <h2 style={{ marginBottom: "1.5rem", fontSize: "1.25rem", fontWeight: 700 }}>
        Theaters List ({theaters.length})
      </h2>

      {theaters.length === 0 ? (
        <p style={{ color: "var(--muted)", textAlign: "center", padding: "2rem" }}>
          No theaters added yet. Create your first theater!
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {theaters.map((theater) => (
            <div
              key={theater.id}
              style={{
                padding: "1rem",
                borderRadius: "var(--radius)",
                background: "var(--muted-bg)",
                border: "1px solid var(--border)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "0.75rem" }}>
                <div>
                  <h3 style={{ marginBottom: "0.25rem", fontWeight: 600 }}>
                    🎪 {theater.name}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>📍 {theater.location}</p>
                </div>
                <button
                  onClick={() => handleDelete(theater.id)}
                  style={{
                    padding: "0.5rem 1rem",
                    borderRadius: "var(--radius)",
                    background: "var(--danger)",
                    color: "white",
                    border: "none",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontSize: "0.875rem",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  Delete
                </button>
              </div>

              {/* Show times */}
              <div style={{ fontSize: "0.85rem" }}>
                <span style={{ color: "var(--muted)", marginRight: "0.5rem" }}>Show Times:</span>
                {theater.shows?.map((time, idx) => (
                  <span
                    key={idx}
                    style={{
                      display: "inline-block",
                      background: "var(--primary-light)",
                      color: "var(--primary-accent)",
                      padding: "0.25rem 0.75rem",
                      borderRadius: "0.25rem",
                      marginRight: "0.5rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {time}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

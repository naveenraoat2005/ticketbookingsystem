import { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { getAllMovies, deleteMovie } from "../../utils";

export default function AdminMovieList({ refreshTrigger = null }) {
  const { addToast } = useApp();
  const [movies, setMovies] = useState([]);

  const loadMovies = () => {
    setMovies(getAllMovies());
  };

  useEffect(() => {
    loadMovies();
  }, [refreshTrigger]);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this movie?")) return;

    try {
      deleteMovie(id);
      setMovies((prev) => prev.filter((m) => m.id !== id));
      addToast("Movie deleted successfully", "success");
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
        Movies List ({movies.length})
      </h2>

      {movies.length === 0 ? (
        <p style={{ color: "var(--muted)", textAlign: "center", padding: "2rem" }}>
          No movies added yet. Create your first movie!
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {movies.map((movie) => (
            <div
              key={movie.id}
              style={{
                padding: "1rem",
                borderRadius: "var(--radius)",
                background: "var(--muted-bg)",
                border: "1px solid var(--border)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <h3 style={{ marginBottom: "0.25rem", fontWeight: 600 }}>
                  {movie.emoji || "🎬"} {movie.title}
                </h3>
                <div style={{ fontSize: "0.75rem", color: "var(--muted)", display: "flex", gap: "1rem" }}>
                  <span>{movie.language}</span>
                  <span>⭐ {movie.rating}</span>
                  <span>₹{movie.price}</span>
                  <span>{movie.genre}</span>
                </div>
              </div>
              <button
                onClick={() => handleDelete(movie.id)}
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
          ))}
        </div>
      )}
    </div>
  );
}

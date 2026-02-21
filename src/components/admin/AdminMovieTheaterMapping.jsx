import { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { getAllMovies, getAllTheaters, assignTheaterToMovie, removeTheaterFromMovie, getTheatersForMovie } from "../../utils";

export default function AdminMovieTheaterMapping() {
  const { addToast } = useApp();
  const [movies, setMovies] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movieTheaters, setMovieTheaters] = useState([]);

  useEffect(() => {
    loadMovies();
    loadTheaters();
  }, []);

  const loadMovies = () => {
    const allMovies = getAllMovies();
    setMovies(allMovies);
    if (allMovies.length > 0 && !selectedMovie) {
      setSelectedMovie(allMovies[0].id);
    }
  };

  const loadTheaters = () => {
    setTheaters(getAllTheaters());
  };

  useEffect(() => {
    if (selectedMovie) {
      const currentTheaters = getTheatersForMovie(selectedMovie);
      setMovieTheaters(currentTheaters.map(t => t.id));
    }
  }, [selectedMovie]);

  const handleTheaterToggle = (theaterId) => {
    const isAssigned = movieTheaters.includes(theaterId);
    
    try {
      if (isAssigned) {
        removeTheaterFromMovie(theaterId, selectedMovie);
        addToast("Theater removed from movie", "success");
      } else {
        assignTheaterToMovie(theaterId, selectedMovie);
        addToast("Theater added to movie", "success");
      }
      
      const updatedTheaters = getTheatersForMovie(selectedMovie);
      setMovieTheaters(updatedTheaters.map(t => t.id));
    } catch (error) {
      addToast(error.message, "error");
    }
  };

  if (movies.length === 0) {
    return (
      <div style={{
        background: "var(--card)",
        borderRadius: "var(--radius)",
        padding: "2rem",
        boxShadow: "var(--shadow-md)",
        textAlign: "center",
        color: "var(--muted)",
      }}>
        <p>No movies available. Create a movie first!</p>
      </div>
    );
  }

  const currentMovie = movies.find(m => m.id === selectedMovie);

  return (
    <div style={{
      background: "var(--card)",
      borderRadius: "var(--radius)",
      padding: "2rem",
      boxShadow: "var(--shadow-md)",
    }}>
      <h2 style={{ marginBottom: "1.5rem", fontSize: "1.25rem", fontWeight: 700 }}>
        🎭 Assign Theaters to Movies
      </h2>

      {/* Movie Selector */}
      <div style={{ marginBottom: "2rem" }}>
        <label style={{ display: "block", marginBottom: "0.75rem", fontWeight: 500 }}>
          Select Movie
        </label>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
          gap: "0.75rem",
        }}>
          {movies.map((movie) => (
            <button
              key={movie.id}
              onClick={() => setSelectedMovie(movie.id)}
              style={{
                padding: "0.75rem",
                borderRadius: "var(--radius)",
                background: selectedMovie === movie.id ? "var(--primary)" : "var(--muted-bg)",
                color: selectedMovie === movie.id ? "white" : "var(--text)",
                border: `2px solid ${selectedMovie === movie.id ? "var(--primary)" : "var(--border)"}`,
                cursor: "pointer",
                fontWeight: 500,
                fontSize: "0.875rem",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                if (selectedMovie !== movie.id) {
                  e.currentTarget.style.borderColor = "var(--primary)";
                }
              }}
              onMouseLeave={(e) => {
                if (selectedMovie !== movie.id) {
                  e.currentTarget.style.borderColor = "var(--border)";
                }
              }}
            >
              {movie.emoji} {movie.title.substring(0, 12)}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Movie Info */}
      {currentMovie && (
        <div style={{
          background: "var(--muted-bg)",
          padding: "1rem",
          borderRadius: "var(--radius)",
          marginBottom: "1.5rem",
          border: "1px solid var(--border)",
        }}>
          <h3 style={{ marginBottom: "0.5rem", fontWeight: 600 }}>
            {currentMovie.emoji} {currentMovie.title}
          </h3>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>
            {movieTheaters.length} theater{movieTheaters.length !== 1 ? 's' : ''} assigned
          </p>
        </div>
      )}

      {/* Theater Selection */}
      <div>
        <label style={{ display: "block", marginBottom: "1rem", fontWeight: 500 }}>
          Select Theaters for this Movie
        </label>
        
        {theaters.length === 0 ? (
          <p style={{ color: "var(--muted)", textAlign: "center", padding: "2rem" }}>
            No theaters available. Create theaters first!
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {theaters.map((theater) => (
              <label
                key={theater.id}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  padding: "1rem",
                  borderRadius: "var(--radius)",
                  background: "var(--muted-bg)",
                  border: "1px solid var(--border)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--primary-light)";
                  e.currentTarget.style.borderColor = "var(--primary)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--muted-bg)";
                  e.currentTarget.style.borderColor = "var(--border)";
                }}
              >
                <input
                  type="checkbox"
                  checked={movieTheaters.includes(theater.id)}
                  onChange={() => handleTheaterToggle(theater.id)}
                  style={{
                    marginRight: "1rem",
                    marginTop: "0.25rem",
                    cursor: "pointer",
                    width: "18px",
                    height: "18px",
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, marginBottom: "0.25rem" }}>
                    🎪 {theater.name}
                  </div>
                  <div style={{ fontSize: "0.875rem", color: "var(--muted)" }}>
                    📍 {theater.location}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: "0.5rem" }}>
                    Shows: {theater.shows?.join(", ") || "No shows"}
                  </div>
                </div>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

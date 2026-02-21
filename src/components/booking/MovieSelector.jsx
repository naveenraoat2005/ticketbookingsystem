export default function MovieSelector({ movies, selectedMovie, onSelect }) {
  if (movies.length === 0) {
    return (
      <p style={{ color: "var(--muted)", textAlign: "center", padding: "2rem" }}>
        No movies match your filters.
      </p>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
        gap: "1rem",
      }}
    >
      {movies.map((movie) => {
        const isSel = selectedMovie?.id === movie.id;
        return (
          <div
            key={movie.id}
            onClick={() => onSelect(movie)}
            style={{
              background:   isSel ? "var(--primary-light)" : "var(--muted-bg)",
              border:       `3px solid ${isSel ? "var(--primary)" : "transparent"}`,
              borderRadius: "var(--radius)",
              padding:      "1rem",
              textAlign:    "center",
              cursor:       "pointer",
              transition:   "all 0.3s",
              transform:    isSel ? "scale(1.03)" : "none",
            }}
          >
            <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>{movie.emoji}</div>
            <div style={{ fontWeight: 600, fontSize: "0.875rem", marginBottom: "0.25rem" }}>{movie.title}</div>
            <div style={{ fontSize: "0.75rem", color: "var(--primary)", fontWeight: 600 }}>₹{movie.price}</div>
          </div>
        );
      })}
    </div>
  );
}

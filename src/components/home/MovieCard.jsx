import { useState } from "react";

export default function MovieCard({ movie, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => onClick(movie.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--card)",
        borderRadius: "var(--radius)",
        overflow: "hidden",
        boxShadow: hovered ? "var(--shadow-lg)" : "var(--shadow-md)",
        cursor: "pointer",
        transition: "all 0.3s",
        transform: hovered ? "translateY(-8px)" : "none",
      }}
    >
      {/* Poster */}
      <div
        style={{
          aspectRatio: "2/3",
          background: movie.image 
            ? `url(${movie.image})`
            : "linear-gradient(135deg, hsl(260 60% 50%), hsl(280 60% 40%))",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "4rem",
          position: "relative",
        }}
      >
        {!movie.image && movie.emoji}
        <div
          style={{
            position: "absolute",
            top: "0.5rem",
            right: "0.5rem",
            background: "rgba(0,0,0,0.8)",
            backdropFilter: "blur(4px)",
            color: "white",
            padding: "0.25rem 0.5rem",
            borderRadius: "0.375rem",
            fontSize: "0.75rem",
            fontWeight: 600,
          }}
        >
          ⭐ {movie.rating}
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: "1rem" }}>
        <div style={{ fontWeight: 600, marginBottom: "0.25rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {movie.title}
        </div>
        <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginBottom: "0.5rem" }}>
          {movie.language} • {movie.genre}
        </div>
        <div style={{ color: "var(--primary)", fontWeight: 700 }}>
          From ₹{movie.price}
        </div>
      </div>
    </div>
  );
}

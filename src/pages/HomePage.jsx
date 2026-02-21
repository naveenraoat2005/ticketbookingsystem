import { useEffect, useState } from "react";
import { useApp }         from "../context/AppContext";
import { MOVIES_DB }      from "../constants";
import { getAllMovies }   from "../utils";
import HeroBanner         from "../components/home/HeroBanner";
import MovieCard          from "../components/home/MovieCard";
import FeaturesSection    from "../components/home/FeaturesSection";
import Footer             from "../components/layout/Footer";

export default function HomePage() {
  const { navigateTo, selectMovieFromHome } = useApp();
  const [movies, setMovies] = useState(() => {
    const adminMovies = getAllMovies();
    // Combine admin movies with defaults, but avoid duplicates
    const combined = adminMovies.length > 0 
      ? [...adminMovies, ...MOVIES_DB.filter(m => !adminMovies.some(am => am.title === m.title))]
      : MOVIES_DB;
    return combined;
  });

  useEffect(() => {
    // Reload movies whenever component mounts
    const adminMovies = getAllMovies();
    const combined = adminMovies.length > 0 
      ? [...adminMovies, ...MOVIES_DB.filter(m => !adminMovies.some(am => am.title === m.title))]
      : MOVIES_DB;
    setMovies(combined);
  }, []);

  return (
    <div>
      <HeroBanner onBookNow={() => navigateTo("booking")} />

      {/* Now Showing */}
      <section style={{ padding: "4rem 1rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            style={{
              display:       "flex", alignItems: "center",
              justifyContent: "space-between",
              marginBottom:  "2.5rem",
            }}
          >
            <div>
              <h2 style={{ fontSize: "1.875rem", fontWeight: 700 }}>Now Showing</h2>
              <p style={{ color: "var(--muted)", marginTop: "0.25rem" }}>
                Book your favorite movies today
              </p>
            </div>
            <span
              onClick={() => navigateTo("booking")}
              style={{ color: "var(--primary)", fontWeight: 500, cursor: "pointer" }}
            >
              View All →
            </span>
          </div>

          <div
            style={{
              display:               "grid",
              gridTemplateColumns:   "repeat(auto-fill, minmax(180px, 1fr))",
              gap:                   "1.5rem",
            }}
          >
            {movies.map((movie, i) => (
              <div key={movie.id} style={{ animation: "slideUp 0.5s ease-out backwards", animationDelay: `${i * 0.1}s` }}>
                <MovieCard movie={movie} onClick={selectMovieFromHome} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturesSection />
      <Footer />
    </div>
  );
}

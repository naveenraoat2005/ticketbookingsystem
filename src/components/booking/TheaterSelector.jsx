export default function TheaterSelector({ theaters, selectedTheater, selectedShowTime, onSelectShowTime }) {
  if (theaters.length === 0) {
    return <p style={{ color: "var(--muted)" }}>No theaters available for this movie.</p>;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {theaters.map((theater) => {
        const isTheaterSel = selectedTheater?.id === theater.id;

        return (
          <div
            key={theater.id}
            style={{
              border:       `2px solid ${isTheaterSel ? "var(--primary)" : "var(--border)"}`,
              borderRadius: "var(--radius)",
              padding:      "1.25rem",
              background:   isTheaterSel ? "var(--primary-light)" : "var(--card)",
              transition:   "all 0.3s",
            }}
          >
            <div style={{ fontWeight: 600, fontSize: "1rem", marginBottom: "0.25rem" }}>
              {theater.name}
            </div>
            <div style={{ fontSize: "0.875rem", color: "var(--muted)", marginBottom: "0.75rem" }}>
              📍 {theater.location}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {theater.shows.map((time) => {
                const isTimeSel = isTheaterSel && selectedShowTime === time;
                return (
                  <button
                    key={time}
                    onClick={() => onSelectShowTime(theater, time)}
                    style={{
                      padding:      "0.5rem 1rem",
                      border:       `2px solid ${isTimeSel ? "var(--primary)" : "var(--border)"}`,
                      borderRadius: "0.5rem",
                      fontSize:     "0.875rem", fontWeight: 500,
                      background:   isTimeSel ? "var(--primary)" : "var(--bg)",
                      color:        isTimeSel ? "white" : "inherit",
                      cursor:       "pointer",
                      transition:   "all 0.2s",
                    }}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

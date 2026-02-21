const LEGEND = [
  { key: "available", bg: "var(--muted-bg)", border: "var(--border)", label: "Available" },
  { key: "selected",  bg: "var(--primary)",  border: "var(--primary)", label: "Selected"  },
  { key: "booked",    bg: "var(--muted)",     border: "var(--muted)",   label: "Booked"    },
];

export default function SeatMap({ seats, onToggle }) {
  return (
    <div style={{ textAlign: "center" }}>
      {/* Screen */}
      <div
        style={{
          background:    "linear-gradient(to bottom, var(--fg), hsl(20 25% 10% / 0.8))",
          color:         "white",
          padding:       "1rem 2rem",
          borderRadius:  "50px",
          fontWeight:    600,
          letterSpacing: 2,
          margin:        "1.5rem auto",
          maxWidth:      400,
        }}
      >
        SCREEN
      </div>

      {/* Legend */}
      <div style={{ display: "flex", justifyContent: "center", gap: "2rem", margin: "1.5rem 0", flexWrap: "wrap" }}>
        {LEGEND.map(({ key, bg, border, label }) => (
          <div key={key} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem" }}>
            <div style={{ width: 24, height: 24, borderRadius: 4, background: bg, border: `2px solid ${border}` }} />
            {label}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div
        style={{
          display:               "grid",
          gridTemplateColumns:   "repeat(9, 1fr)",
          gap:                   "0.5rem",
          maxWidth:              450,
          margin:                "2rem auto",
        }}
      >
        {seats.map(({ id, booked, selected }) => (
          <div
            key={id}
            onClick={() => !booked && onToggle(id)}
            title={booked ? "Already booked" : id}
            style={{
              aspectRatio:  "1",
              border:       `2px solid ${booked ? "var(--muted)" : selected ? "var(--primary)" : "var(--border)"}`,
              borderRadius: 6,
              background:   booked ? "var(--muted)" : selected ? "var(--primary)" : "var(--muted-bg)",
              cursor:       booked ? "not-allowed" : "pointer",
              display:      "flex", alignItems: "center", justifyContent: "center",
              fontSize:     "0.6rem", fontWeight: 600,
              color:        booked || selected ? "white" : "inherit",
              transition:   "all 0.2s",
            }}
          >
            {id}
          </div>
        ))}
      </div>
    </div>
  );
}

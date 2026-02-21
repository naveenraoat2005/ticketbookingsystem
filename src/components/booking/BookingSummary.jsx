export default function BookingSummary({ booking, formattedDate, total }) {
  const { movie, theater, showTime, selectedSeats } = booking;

  return (
    <aside
      style={{
        background:    "var(--card)",
        borderRadius:  "var(--radius)",
        padding:       "1.5rem",
        boxShadow:     "var(--shadow-sm)",
        height:        "fit-content",
        position:      "sticky",
        top:           80,
      }}
    >
      <h3
        style={{
          fontSize:      "1.125rem", fontWeight: 600,
          marginBottom:  "1rem",
          paddingBottom: "1rem",
          borderBottom:  "1px solid var(--border)",
        }}
      >
        Booking Summary
      </h3>

      {!movie ? (
        <div style={{ textAlign: "center", padding: "2rem", color: "var(--muted)" }}>
          <div style={{ fontSize: "4rem", opacity: 0.3, marginBottom: "1rem" }}>🎬</div>
          <p>Select a movie to proceed</p>
        </div>
      ) : (
        <div style={{ fontSize: "0.875rem" }}>
          {[
            ["Date",       formattedDate],
            ["Movie",      movie.title],
            ["Price",      `₹${movie.price}/seat`],
            theater   ? ["Theater",   theater.name]   : null,
            showTime  ? ["Show Time", showTime]        : null,
            selectedSeats.length > 0 ? ["Seats", selectedSeats.join(", ")] : null,
          ]
            .filter(Boolean)
            .map(([label, value]) => (
              <p key={label} style={{ marginBottom: "0.75rem" }}>
                <strong>{label}: </strong>{value}
              </p>
            ))}

          {selectedSeats.length > 0 && (
            <p
              style={{
                color:        "var(--primary)",
                fontSize:     "1.125rem", fontWeight: 700,
                marginTop:    "1rem", paddingTop: "1rem",
                borderTop:    "1px solid var(--border)",
              }}
            >
              <strong>Total: </strong>₹{total}
            </p>
          )}
        </div>
      )}
    </aside>
  );
}

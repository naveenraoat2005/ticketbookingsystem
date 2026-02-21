import QRCode from "../ui/QRCode";

export default function TicketCard({ booking, onCancel, animDelay = 0 }) {
  const isCancelled = booking.status === "Cancelled";

  const rows = [
    ["Theater",     booking.theater],
    ["Show Time",   booking.showTime],
    ["Seats",       booking.seats.join(", ")],
    ["Amount Paid", `₹${booking.amount}`],
    ["Booking ID",  booking.id],
  ];

  return (
    <div
      style={{
        background:     "var(--card)",
        borderRadius:   "var(--radius)",
        overflow:       "hidden",
        boxShadow:      "var(--shadow-md)",
        animation:      "slideUp 0.5s ease-out backwards",
        animationDelay: `${animDelay}s`,
        opacity:        isCancelled ? 0.65 : 1,
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
          color:      "white",
          padding:    "1.25rem",
        }}
      >
        <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.25rem" }}>
          {booking.movieEmoji} {booking.movie}
        </h3>
        <p style={{ fontSize: "0.875rem", opacity: 0.9 }}>{booking.date}</p>
      </div>

      {/* Detail rows */}
      <div style={{ padding: "1.25rem" }}>
        {rows.map(([label, value]) => (
          <div
            key={label}
            style={{
              display:      "flex", justifyContent: "space-between",
              padding:      "0.75rem 0",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <span style={{ color: "var(--muted)", fontSize: "0.875rem" }}>{label}</span>
            <span
              style={{
                fontWeight:  600,
                color:       label === "Amount Paid" ? "var(--primary)" : "inherit",
                fontFamily:  label === "Booking ID"  ? "monospace"      : "inherit",
                fontSize:    label === "Booking ID"  ? "0.75rem"        : "inherit",
              }}
            >
              {value}
            </span>
          </div>
        ))}

        {/* Status badge */}
        <div
          style={{
            background:   isCancelled ? "hsl(0 84% 60% / 0.1)" : "hsl(142 71% 45% / 0.1)",
            color:        isCancelled ? "var(--danger)"          : "var(--success)",
            padding:      "0.75rem", borderRadius: "var(--radius)",
            textAlign:    "center", fontWeight: 600,
            marginTop:    "1rem",
          }}
        >
          {isCancelled ? "✗ Cancelled" : "✓ Confirmed"}
        </div>

        {/* QR code */}
        {!isCancelled && (
          <div
            style={{
              display: "flex", justifyContent: "center",
              marginTop: "1rem", padding: "1rem",
              background: "var(--muted-bg)",
              borderRadius: "var(--radius)",
            }}
          >
            <QRCode data={booking.id + booking.movie + booking.seats.join("")} size={88} />
          </div>
        )}
      </div>

      {/* Cancel action */}
      {!isCancelled && (
        <div
          style={{
            display:    "flex", gap: "0.75rem",
            padding:    "1rem 1.25rem",
            background: "hsl(30 15% 94% / 0.5)",
          }}
        >
          <button
            onClick={() => onCancel(booking.id)}
            style={{
              flex:          1,
              padding:       "0.625rem",
              borderRadius:  "var(--radius)",
              background:    "var(--danger)",
              color:         "white", border: "none",
              fontWeight:    600, cursor: "pointer",
              fontSize:      "0.875rem",
            }}
          >
            Cancel Booking
          </button>
        </div>
      )}
    </div>
  );
}

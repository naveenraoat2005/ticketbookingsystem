import { useState, useEffect, useCallback } from "react";
import { useApp }        from "../context/AppContext";
import { cancelBookingById, getBookingsForUser } from "../utils";
import TicketCard        from "../components/tickets/TicketCard";

export default function TicketsPage() {
  const { currentUser, navigateTo, addToast } = useApp();
  const [bookings, setBookings] = useState([]);

  // Load (or reload) bookings whenever the user changes
  const loadBookings = useCallback(() => {
    if (!currentUser) return;
    setBookings(getBookingsForUser(currentUser.email));
  }, [currentUser]);

  useEffect(() => { loadBookings(); }, [loadBookings]);

  function handleCancel(id) {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    const updated = cancelBookingById(id);
    setBookings(updated.filter((b) => b.userEmail === currentUser?.email));
    addToast("Booking cancelled successfully");
  }

  return (
    <div style={{ padding: "2rem 1rem", minHeight: "calc(100vh - 64px)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "2rem", animation: "fadeIn 0.5s ease-out" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem" }}>My Tickets</h1>
          <p style={{ color: "var(--muted)" }}>View and manage your booked tickets</p>
        </div>

        {bookings.length === 0 ? (
          <div
            style={{
              textAlign:    "center",
              padding:      "4rem",
              background:   "var(--card)",
              borderRadius: "var(--radius)",
            }}
          >
            <div style={{ fontSize: "4rem", opacity: 0.3, marginBottom: "1rem" }}>🎫</div>
            <h3 style={{ marginBottom: "0.5rem" }}>No Tickets Yet</h3>
            <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
              You haven't booked any tickets yet.
            </p>
            <button
              onClick={() => navigateTo("booking")}
              style={{
                padding:      "0.75rem 2rem",
                borderRadius: "var(--radius)",
                background:   "linear-gradient(135deg, var(--primary), var(--primary-dark))",
                color:        "white", border: "none",
                fontWeight:   600, cursor: "pointer",
              }}
            >
              🎫 Book Now
            </button>
          </div>
        ) : (
          <div
            style={{
              display:             "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
              gap:                 "1.5rem",
            }}
          >
            {bookings.map((booking, i) => (
              <TicketCard
                key={booking.id}
                booking={booking}
                onCancel={handleCancel}
                animDelay={i * 0.1}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

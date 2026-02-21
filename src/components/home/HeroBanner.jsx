export default function HeroBanner({ onBookNow }) {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
        padding: "5rem 1rem",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative blobs */}
      <div style={{ position:"absolute", width:80,  height:80,  borderRadius:"50%", background:"rgba(255,255,255,0.1)", filter:"blur(40px)", top:40,    left:40    }} />
      <div style={{ position:"absolute", width:128, height:128, borderRadius:"50%", background:"rgba(255,255,255,0.1)", filter:"blur(40px)", bottom:40, right:40   }} />

      <div
        style={{
          maxWidth: 768, margin: "0 auto",
          textAlign: "center",
          animation: "fadeIn 0.6s ease-out",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            background: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)",
            padding: "0.5rem 1rem", borderRadius: 9999,
            marginBottom: "1.5rem",
            fontSize: "0.875rem", fontWeight: 500,
          }}
        >
          ⭐ #1 Movie Booking Platform
        </div>

        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.75rem)",
            fontWeight: 800, lineHeight: 1.1,
            marginBottom: "1.5rem",
          }}
        >
          Book Your Perfect<br />Movie Experience
        </h1>

        <p
          style={{
            fontSize: "1.125rem", opacity: 0.9,
            marginBottom: "2rem",
            maxWidth: "36rem", marginLeft: "auto", marginRight: "auto",
          }}
        >
          Discover the latest blockbusters, select your seats, and enjoy a
          seamless booking experience.
        </p>

        <button
          onClick={onBookNow}
          style={{
            padding: "0.875rem 2rem",
            borderRadius: "var(--radius)",
            background: "hsl(30 20% 98%)",
            color: "var(--primary)",
            border: "none", fontWeight: 700, fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; }}
        >
          🎫 Book Tickets Now
        </button>
      </div>
    </section>
  );
}

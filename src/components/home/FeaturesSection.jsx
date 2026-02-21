const FEATURES = [
  { icon: "🎬", title: "Latest Movies",        desc: "Get access to the latest blockbusters"          },
  { icon: "💺", title: "Easy Seat Selection",  desc: "Choose your perfect seats interactively"       },
  { icon: "📧", title: "Instant Confirmation", desc: "Receive your e-tickets instantly"               },
];

export default function FeaturesSection() {
  return (
    <section style={{ background: "var(--card)", padding: "4rem 1rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h2 style={{ fontSize: "1.875rem", fontWeight: 700 }}>Why Choose Us?</h2>
          <p style={{ color: "var(--muted)", marginTop: "0.25rem" }}>
            Experience the best movie booking platform
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {FEATURES.map(({ icon, title, desc }) => (
            <div
              key={title}
              style={{
                background: "var(--bg)",
                borderRadius: "var(--radius)",
                padding: "1.5rem",
                textAlign: "center",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{icon}</div>
              <h3 style={{ fontSize: "1.125rem", fontWeight: 700, marginBottom: "0.5rem" }}>{title}</h3>
              <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

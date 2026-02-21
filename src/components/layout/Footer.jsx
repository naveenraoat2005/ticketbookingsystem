export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--fg)",
        color: "var(--bg)",
        padding: "2rem 1rem",
      }}
    >
      <div
        style={{
          maxWidth: 1280, margin: "0 auto",
          display: "flex", flexWrap: "wrap",
          justifyContent: "space-between", alignItems: "center",
          gap: "1rem",
        }}
      >
        <p style={{ opacity: 0.7, fontSize: "0.875rem" }}>
          © 2024 BookMyShow. All rights reserved.
        </p>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <a
            href="#"
            style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "0.875rem" }}
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function BookingFilters({ filterLang, maxPrice, onLangChange, onPriceChange }) {
  return (
    <aside
      style={{
        background: "var(--card)",
        borderRadius: "var(--radius)",
        padding: "1.5rem",
        boxShadow: "var(--shadow-sm)",
        height: "fit-content",
      }}
    >
      {/* Language */}
      <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "1rem" }}>Language</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.5rem" }}>
        {["english", "hindi"].map((lang) => (
          <label
            key={lang}
            style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", fontSize: "0.875rem" }}
          >
            <input
              type="checkbox"
              checked={filterLang[lang]}
              onChange={(e) => onLangChange(lang, e.target.checked)}
            />
            <span>{lang.charAt(0).toUpperCase() + lang.slice(1)}</span>
          </label>
        ))}
      </div>

      {/* Price */}
      <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "0.75rem" }}>Max Price</h3>
      <input
        type="range"
        min={100}
        max={500}
        value={maxPrice}
        onChange={(e) => onPriceChange(Number(e.target.value))}
        style={{ width: "100%" }}
      />
      <p style={{ fontSize: "0.875rem", color: "var(--muted)", marginTop: "0.5rem" }}>
        Up to ₹{maxPrice}
      </p>
    </aside>
  );
}

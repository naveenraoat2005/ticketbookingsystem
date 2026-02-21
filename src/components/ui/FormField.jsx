export default function FormField({ label, error, children }) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <label
        style={{
          display: "block",
          fontSize: "0.875rem",
          fontWeight: 500,
          marginBottom: "0.5rem",
        }}
      >
        {label}
      </label>

      {children}

      {error && (
        <p
          style={{
            color: "var(--danger)",
            fontSize: "0.75rem",
            marginTop: "0.25rem",
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}

/** Shared input style; pass hasError=true to highlight in red */
export function inputStyle(hasError = false) {
  return {
    width: "100%",
    padding: "0.75rem 1rem",
    border: `1px solid ${hasError ? "var(--danger)" : "var(--border)"}`,
    borderRadius: "var(--radius)",
    fontSize: "0.875rem",
    background: "var(--bg)",
    outline: "none",
    transition: "border-color 0.2s",
  };
}

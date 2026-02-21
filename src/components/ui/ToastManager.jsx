export default function ToastManager({ toasts }) {
  if (!toasts.length) return null;

  const bgMap = {
    success: "var(--success)",
    error:   "var(--danger)",
    default: "var(--fg)",
  };

  return (
    <div
      style={{
        position: "fixed", bottom: "1.5rem", right: "1.5rem",
        zIndex: 200, display: "flex", flexDirection: "column", gap: "0.5rem",
        pointerEvents: "none",
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          style={{
            background: bgMap[t.type] ?? bgMap.default,
            color: "white",
            padding: "1rem 1.5rem",
            borderRadius: "var(--radius)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            maxWidth: 350,
            animation: "slideUp 0.3s ease-out",
            fontSize: "0.875rem",
            fontWeight: 500,
          }}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

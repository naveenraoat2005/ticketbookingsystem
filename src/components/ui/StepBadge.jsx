export default function StepBadge({ children }) {
  return (
    <span
      style={{
        width: 28, height: 28,
        borderRadius: "50%",
        background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
        color: "white",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        fontSize: "0.875rem", fontWeight: 700,
        flexShrink: 0,
      }}
    >
      {children}
    </span>
  );
}

import { useApp } from "../../context/AppContext";
import { Modal }   from "../ui";

export default function LoginRequiredModal() {
  const { loginRequiredOpen, closeLoginRequired, openAuth } = useApp();

  return (
    <Modal open={loginRequiredOpen} onClose={closeLoginRequired}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🔐</div>
        <h2 style={{ marginBottom: "0.5rem" }}>Please Login</h2>
        <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
          Login to access this feature
        </p>
        <button
          onClick={() => { closeLoginRequired(); openAuth(); }}
          style={{
            padding: "0.75rem 2rem",
            borderRadius: "var(--radius)",
            background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
            color: "white", border: "none",
            fontWeight: 600, fontSize: "0.875rem", cursor: "pointer",
          }}
        >
          Login
        </button>
      </div>
    </Modal>
  );
}

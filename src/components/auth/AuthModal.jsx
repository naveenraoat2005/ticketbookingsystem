import { useApp }   from "../../context/AppContext";
import { useAuth }  from "../../hooks/useAuth";
import { Modal }    from "../ui";
import FormField, { inputStyle } from "../ui/FormField";

export default function AuthModal() {
  const { authOpen, closeAuth, loginUser } = useApp();

  const {
    mode, loginData, regData, errors,
    handleLogin, handleRegister,
    updateLoginField, updateRegField,
    resetForms,
    switchToRegister, switchToLogin,
  } = useAuth((user, message) => loginUser(user, message));

  function handleClose() {
    resetForms();
    closeAuth();
  }

  const REG_FIELDS = [
    { label: "Full Name",        key: "name",     type: "text",     placeholder: "Your name"          },
    { label: "Email",            key: "email",    type: "email",    placeholder: "Enter email"         },
    { label: "Password",         key: "password", type: "password", placeholder: "Min 6 characters"   },
    { label: "Confirm Password", key: "confirm",  type: "password", placeholder: "Re-enter password"  },
  ];

  return (
    <Modal open={authOpen} onClose={handleClose}>
      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h2>
      </div>

      {mode === "login" ? (
        <form onSubmit={handleLogin}>
          {errors.form && (
            <p style={{ color: "var(--danger)", fontSize: "0.875rem", marginBottom: "1rem", textAlign: "center" }}>
              {errors.form}
            </p>
          )}

          <FormField label="Email" error={errors.email}>
            <input
              type="email"
              style={inputStyle(!!errors.email)}
              value={loginData.email}
              placeholder="Enter email"
              onChange={(e) => updateLoginField("email", e.target.value)}
            />
          </FormField>

          <FormField label="Password" error={errors.password}>
            <input
              type="password"
              style={inputStyle(!!errors.password)}
              value={loginData.password}
              placeholder="Enter password"
              onChange={(e) => updateLoginField("password", e.target.value)}
            />
          </FormField>

          <button type="submit" style={submitBtnStyle}>Login</button>

          <p style={toggleStyle}>
            Don't have an account?{" "}
            <span style={linkStyle} onClick={switchToRegister}>Register here</span>
          </p>
        </form>
      ) : (
        <form onSubmit={handleRegister}>
          {REG_FIELDS.map(({ label, key, type, placeholder }) => (
            <FormField key={key} label={label} error={errors[key]}>
              <input
                type={type}
                style={inputStyle(!!errors[key])}
                value={regData[key]}
                placeholder={placeholder}
                onChange={(e) => updateRegField(key, e.target.value)}
              />
            </FormField>
          ))}

          <button type="submit" style={submitBtnStyle}>Create Account</button>

          <p style={toggleStyle}>
            Already have an account?{" "}
            <span style={linkStyle} onClick={switchToLogin}>Login here</span>
          </p>
        </form>
      )}
    </Modal>
  );
}

// ── Local styles ──────────────────────────────────────────────────────────────
const submitBtnStyle = {
  width: "100%", padding: "0.75rem",
  borderRadius: "var(--radius)",
  background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
  color: "white", border: "none",
  fontWeight: 600, fontSize: "0.875rem", cursor: "pointer",
  boxShadow: "0 4px 14px hsl(24 95% 53% / 0.35)",
};

const toggleStyle = {
  textAlign: "center", marginTop: "1rem",
  fontSize: "0.875rem", color: "var(--muted)",
};

const linkStyle = {
  color: "var(--primary)", fontWeight: 600, cursor: "pointer",
};

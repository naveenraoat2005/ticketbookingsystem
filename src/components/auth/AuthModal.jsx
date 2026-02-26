import { useState } from "react";
import { registerUser, signIn } from "../../services/authService";
import { isValidEmail } from "../../utils";
import { useApp } from "../../context/AppContext";
import { Modal } from "../ui";
import FormField, { inputStyle } from "../ui/FormField";

export default function AuthModal() {
  const { authOpen, closeAuth, loginUser, addToast } = useApp();
  const [mode, setMode] = useState("login"); // "login" or "register"
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Form states
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [regData, setRegData] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  // ─── Validation ──────────────────────────────────────────────────────────────
  const validateLogin = () => {
    const errs = {};
    if (!loginData.email) errs.email = "Email required";
    else if (!isValidEmail(loginData.email)) errs.email = "Invalid email";

    if (!loginData.password) errs.password = "Password required";

    return errs;
  };

  const validateRegister = () => {
    const errs = {};
    if (!regData.name.trim()) errs.name = "Name required";
    if (!regData.email) errs.email = "Email required";
    else if (!isValidEmail(regData.email)) errs.email = "Invalid email";

    if (!regData.password) errs.password = "Password required";
    else if (regData.password.length < 6)
      errs.password = "Min 6 characters";

    if (regData.password !== regData.confirm)
      errs.confirm = "Passwords do not match";

    return errs;
  };

  // ─── Handlers ────────────────────────────────────────────────────────────────
  const handleLogin = async (e) => {
    e.preventDefault();
    setErrors({});

    const validationErrs = validateLogin();
    if (Object.keys(validationErrs).length) {
      setErrors(validationErrs);
      return;
    }

    setIsLoading(true);
    try {
      const response = await signIn(
        loginData.email,
        loginData.password
      );

      if (!response.user) {
        throw new Error("No user returned from login");
      }

      const welcomeMsg = response.user.role === 'admin' 
        ? `Welcome Admin, ${response.user.name}!`
        : `Welcome back, ${response.user.name}!`;
      
      loginUser(response.user, welcomeMsg);
      setLoginData({ email: "", password: "" });
      closeAuth();
    } catch (error) {
      const message = error.message?.includes("Invalid login credentials")
        ? "Invalid email or password"
        : error.message || "Login failed. Please try again.";
      setErrors({
        form: message,
      });
      addToast(message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrors({});

    const validationErrs = validateRegister();
    if (Object.keys(validationErrs).length) {
      setErrors(validationErrs);
      return;
    }

    setIsLoading(true);
    try {
      const user = await registerUser(
        regData.email,
        regData.password,
        regData.name.trim()
      );

      if (!user) {
        throw new Error("Failed to create account");
      }

      const roleMsg = user.role === 'admin' ? ' as Administrator' : '';
      loginUser(user, `Welcome${roleMsg}, ${user.name}!`);
      setRegData({
        name: "",
        email: "",
        password: "",
        confirm: "",
      });
      closeAuth();
    } catch (error) {
      const message =
        error.message?.includes("already registered") ||
        error.message?.includes("duplicate") ||
        error.message?.includes("User already exists")
          ? "This email is already registered"
          : error.message || "Registration failed. Please try again.";

      setErrors({ form: message });
      addToast(message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const REG_FIELDS = [
    { label: "Full Name", key: "name", type: "text", placeholder: "Your name" },
    { label: "Email", key: "email", type: "email", placeholder: "Enter email" },
    {
      label: "Password",
      key: "password",
      type: "password",
      placeholder: "Min 6 characters",
    },
    {
      label: "Confirm Password",
      key: "confirm",
      type: "password",
      placeholder: "Re-enter password",
    },
  ];

  const handleClose = () => {
    setLoginData({ email: "", password: "" });
    setRegData({ name: "", email: "", password: "", confirm: "" });
    setErrors({});
    closeAuth();
  };

  const updateLoginField = (field, value) => {
    setLoginData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const updateRegField = (field, value) => {
    setRegData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const switchToRegister = () => {
    setMode("register");
    setErrors({});
  };

  const switchToLogin = () => {
    setMode("login");
    setErrors({});
  };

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
            <p
              style={{
                color: "var(--danger)",
                fontSize: "0.875rem",
                marginBottom: "1rem",
                textAlign: "center",
              }}
            >
              {errors.form}
            </p>
          )}

          <FormField label="Email" error={errors.email}>
            <input
              type="email"
              disabled={isLoading}
              style={inputStyle(!!errors.email)}
              value={loginData.email}
              placeholder="Enter email"
              onChange={(e) => updateLoginField("email", e.target.value)}
            />
          </FormField>

          <FormField label="Password" error={errors.password}>
            <input
              type="password"
              disabled={isLoading}
              style={inputStyle(!!errors.password)}
              value={loginData.password}
              placeholder="Enter password"
              onChange={(e) => updateLoginField("password", e.target.value)}
            />
          </FormField>

          <button
            type="submit"
            disabled={isLoading}
            style={getSubmitBtnStyle(isLoading)}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>

          <p style={toggleStyle}>
            Don't have an account?{" "}
            <span style={linkStyle} onClick={switchToRegister}>
              Register here
            </span>
          </p>
        </form>
      ) : (
        <form onSubmit={handleRegister}>
          {errors.form && (
            <p
              style={{
                color: "var(--danger)",
                fontSize: "0.875rem",
                marginBottom: "1rem",
                textAlign: "center",
              }}
            >
              {errors.form}
            </p>
          )}

          {REG_FIELDS.map(({ label, key, type, placeholder }) => (
            <FormField key={key} label={label} error={errors[key]}>
              <input
                type={type}
                disabled={isLoading}
                style={inputStyle(!!errors[key])}
                value={regData[key]}
                placeholder={placeholder}
                onChange={(e) => updateRegField(key, e.target.value)}
              />
            </FormField>
          ))}

          <button
            type="submit"
            disabled={isLoading}
            style={getSubmitBtnStyle(isLoading)}
          >
            {isLoading ? "Creating Account..." : "Create Account"}
          </button>

          <p style={toggleStyle}>
            Already have an account?{" "}
            <span style={linkStyle} onClick={switchToLogin}>
              Login here
            </span>
          </p>
        </form>
      )}
    </Modal>
  );
}

// ── Local styles ──────────────────────────────────────────────────────────────
const submitBtnStyle = {
  width: "100%",
  padding: "0.75rem",
  borderRadius: "var(--radius)",
  background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
  color: "white",
  border: "none",
  fontWeight: 600,
  fontSize: "0.875rem",
  cursor: "pointer",
  boxShadow: "0 4px 14px hsl(24 95% 53% / 0.35)",
  opacity: 1,
  transition: "opacity 0.2s",
};

// Override for disabled state in component render
const getSubmitBtnStyle = (disabled) => ({
  ...submitBtnStyle,
  opacity: disabled ? 0.6 : 1,
  cursor: disabled ? "not-allowed" : "pointer",
});

const toggleStyle = {
  textAlign: "center",
  marginTop: "1rem",
  fontSize: "0.875rem",
  color: "var(--muted)",
};

const linkStyle = {
  color: "var(--primary)",
  fontWeight: 600,
  cursor: "pointer",
};

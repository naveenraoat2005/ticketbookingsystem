import { useState } from "react";
import { signUp, signIn } from "../services/authService";
import { isValidEmail } from "../utils";

function emptyLogin()    { return { email: "", password: "" }; }
function emptyRegister() { return { name: "", email: "", password: "", confirm: "" }; }

export function useAuth(onSuccess) {
  const [mode, setMode]           = useState("login");
  const [loginData, setLoginData] = useState(emptyLogin());
  const [regData, setRegData]     = useState(emptyRegister());
  const [errors, setErrors]       = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // ── Validation ──────────────────────────────────────────────────────────────
  function validateLogin() {
    const errs = {};
    if (!loginData.email)                     errs.email    = "Email required";
    else if (!isValidEmail(loginData.email))  errs.email    = "Invalid email";
    if (!loginData.password)                  errs.password = "Password required";
    return errs;
  }

  function validateRegister() {
    const errs = {};
    if (!regData.name.trim())                  errs.name     = "Name required";
    if (!regData.email)                        errs.email    = "Email required";
    else if (!isValidEmail(regData.email))     errs.email    = "Invalid email";
    if (!regData.password)                     errs.password = "Password required";
    else if (regData.password.length < 6)      errs.password = "Min 6 characters";
    if (regData.password !== regData.confirm)  errs.confirm  = "Passwords do not match";
    return errs;
  }

  // ── Submit handlers ─────────────────────────────────────────────────────────
  async function handleLogin(e) {
    e.preventDefault();
    const errs = validateLogin();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setIsLoading(true);
    try {
      const { user } = await signIn({
        email: loginData.email,
        password: loginData.password,
      });
      onSuccess(user, `Welcome back, ${user.name}!`);
      resetForms();
    } catch (error) {
      setErrors({ form: error.message || "Login failed. Please try again." });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    const errs = validateRegister();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setIsLoading(true);
    try {
      const { user } = await signUp({
        email: regData.email,
        password: regData.password,
        name: regData.name.trim(),
        role: "customer",
      });
      onSuccess(user, `Welcome, ${user.name}!`);
      resetForms();
    } catch (error) {
      // Check if error is about duplicate email
      if (error.message?.includes("already registered")) {
        setErrors({ email: "Email already registered" });
      } else {
        setErrors({ form: error.message || "Registration failed. Please try again." });
      }
    } finally {
      setIsLoading(false);
    }
  }

  // ── Field change helpers ────────────────────────────────────────────────────
  function updateLoginField(field, value) {
    setLoginData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
  }

  function updateRegField(field, value) {
    setRegData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function resetForms() {
    setLoginData(emptyLogin());
    setRegData(emptyRegister());
    setErrors({});
  }

  function switchToRegister() { setMode("register"); setErrors({}); }
  function switchToLogin()    { setMode("login");    setErrors({}); }

  return {
    mode,
    loginData,
    regData,
    errors,
    isLoading,
    handleLogin,
    handleRegister,
    updateLoginField,
    updateRegField,
    resetForms,
    switchToRegister,
    switchToLogin,
  };
}

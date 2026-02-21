import { useState } from "react";
import { storage, isValidEmail } from "../utils";
import { STORAGE_KEYS } from "../constants";

function emptyLogin()    { return { email: "", password: "" }; }
function emptyRegister() { return { name: "", email: "", password: "", confirm: "" }; }

export function useAuth(onSuccess) {
  const [mode, setMode]           = useState("login");
  const [loginData, setLoginData] = useState(emptyLogin());
  const [regData, setRegData]     = useState(emptyRegister());
  const [errors, setErrors]       = useState({});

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
  function handleLogin(e) {
    e.preventDefault();
    const errs = validateLogin();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const users = storage.get(STORAGE_KEYS.USERS, []);
    const user  = users.find((u) => u.email === loginData.email && u.password === loginData.password);

    if (!user) {
      setErrors({ form: "Invalid email or password" });
      return;
    }
    onSuccess(user, `Welcome back, ${user.name}!`);
    resetForms();
  }

  function handleRegister(e) {
    e.preventDefault();
    const errs = validateRegister();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const users = storage.get(STORAGE_KEYS.USERS, []);
    if (users.some((u) => u.email === regData.email)) {
      setErrors({ email: "Email already registered" });
      return;
    }

    const newUser = {
      id:       Date.now(),
      name:     regData.name.trim(),
      email:    regData.email,
      password: regData.password,
      role:     "user",  // Regular users have 'user' role by default
    };
    storage.set(STORAGE_KEYS.USERS, [...users, newUser]);
    onSuccess(newUser, `Welcome, ${newUser.name}!`);
    resetForms();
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
    handleLogin,
    handleRegister,
    updateLoginField,
    updateRegField,
    resetForms,
    switchToRegister,
    switchToLogin,
  };
}

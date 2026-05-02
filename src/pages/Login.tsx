import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import ToastContainer, { useToast } from "../components/Toast";
import "./Auth.css";

export default function Login() {
  const { login, loading } = useAuth();
  const { toasts, addToast, removeToast } = useToast();
  const [form, setForm] = useState({ username: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation
    if (form.username.trim().length < 3) {
      addToast("Username must be at least 3 characters", "error");
      return;
    }
    if (form.password.length < 6) {
      addToast("Password must be at least 6 characters", "error");
      return;
    }

    const result = await login(form);
    if (result.success) {
      addToast("Login successful! Welcome back.", "success");
    } else {
      addToast(result.error, "error");
    }
  };

  return (
    <section className="page-section">
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <span className="auth-icon">🔑</span>
            <h1>Welcome Back</h1>
            <p>Log in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="login-username">Username</label>
              <input
                id="login-username"
                name="username"
                type="text"
                value={form.username}
                onChange={handleChange}
                placeholder="doejohn"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? "Logging in…" : "Login"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import ToastContainer, { useToast } from "../components/Toast";
import "./Auth.css";

export default function Register() {
  const { register, loading } = useAuth();
  const { toasts, addToast, removeToast } = useToast();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "ADMIN",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation
    if (form.username.trim().length < 3) {
      addToast("Username must be at least 3 characters", "error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      addToast("Please enter a valid email address", "error");
      return;
    }
    if (form.password.length < 6) {
      addToast("Password must be at least 6 characters", "error");
      return;
    }

    const result = await register(form);
    if (result.success) {
      addToast("Registration successful! You can now log in.", "success");
      setForm({ username: "", email: "", password: "", role: "ADMIN" });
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
            <span className="auth-icon">🚀</span>
            <h1>Create Account</h1>
            <p>Sign up to get started</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="reg-username">Username</label>
              <input
                id="reg-username"
                name="username"
                type="text"
                value={form.username}
                onChange={handleChange}
                placeholder="doejohn"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-email">Email</label>
              <input
                id="reg-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="user@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-password">Password</label>
              <input
                id="reg-password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-role">Role</label>
              <select
                id="reg-role"
                name="role"
                value={form.role}
                onChange={handleChange}
              >
                <option value="ADMIN">Admin</option>
                <option value="USER">User</option>
              </select>
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? "Registering…" : "Register"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

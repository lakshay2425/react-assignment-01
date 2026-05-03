import { useForm, type SubmitHandler } from "react-hook-form";
import { useAuth } from "../hooks/useAuth";
import ToastContainer, { useToast } from "../components/Toast";
import type { RegisterPayload } from "../types";
import "./Auth.css";

export default function Register() {
  const { register: registerAuth, loading } = useAuth();
  const { toasts, addToast, removeToast } = useToast();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterPayload>({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      role: "ADMIN",
    },
  });

  const onSubmit: SubmitHandler<RegisterPayload> = async (data) => {
    const result = await registerAuth(data);
    if (result.success) {
      addToast("Registration successful! You can now log in.", "success");
      reset();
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

          <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
            <div className="form-group">
              <label htmlFor="reg-username">Username</label>
              <input
                id="reg-username"
                type="text"
                placeholder="doejohn"
                {...register("username", {
                  required: "Username is required",
                  minLength: {
                    value: 3,
                    message: "Username must be at least 3 characters",
                  },
                })}
              />
              {errors.username && (
                <span className="error-text">{errors.username.message}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="reg-email">Email</label>
              <input
                id="reg-email"
                type="email"
                placeholder="user@example.com"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
              />
              {errors.email && (
                <span className="error-text">{errors.email.message}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="reg-password">Password</label>
              <input
                id="reg-password"
                type="password"
                placeholder="••••••••"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
              />
              {errors.password && (
                <span className="error-text">{errors.password.message}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="reg-role">Role</label>
              <select
                id="reg-role"
                {...register("role", { required: "Role is required" })}
              >
                <option value="ADMIN">Admin</option>
                <option value="USER">User</option>
              </select>
              {errors.role && (
                <span className="error-text">{errors.role.message}</span>
              )}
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

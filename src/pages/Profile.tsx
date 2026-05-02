import { useAuth } from "../hooks/useAuth";
import Loader from "../components/Loader";
import "./Auth.css";

export default function Profile() {
  const { user, loading } = useAuth();

  if (loading) return <Loader />;

  return (
    <section className="page-section">
      <div className="auth-container">
        <div className="auth-card profile-card">
          <div className="auth-header">
            <span className="auth-icon">👤</span>
            <h1>Profile</h1>
            <p>Logged-in user details</p>
          </div>

          {user ? (
            <div className="profile-details">
              {user.avatar?.url && (
                <img
                  src={user.avatar.url}
                  alt="Avatar"
                  className="profile-avatar"
                />
              )}
              <div className="profile-info-grid">
                <div className="profile-item">
                  <span className="profile-label">Username</span>
                  <span className="profile-value">@{user.username}</span>
                </div>
                <div className="profile-item">
                  <span className="profile-label">Email</span>
                  <span className="profile-value">{user.email}</span>
                </div>
                <div className="profile-item">
                  <span className="profile-label">Role</span>
                  <span className="profile-value badge">{user.role}</span>
                </div>
                <div className="profile-item">
                  <span className="profile-label">Email Verified</span>
                  <span className="profile-value">
                    {user.isEmailVerified ? "✅ Yes" : "❌ No"}
                  </span>
                </div>
                <div className="profile-item">
                  <span className="profile-label">Joined</span>
                  <span className="profile-value">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="auth-alert info">
              You are not logged in. Please log in first to see your profile.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

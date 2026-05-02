import { useFetch } from "../hooks/useFetch";
import type { RandomUser } from "../types";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import "./Users.css";

const API_URL =
  "https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=10";

export default function Users() {
  const { data: users, loading, error } = useFetch<RandomUser>(API_URL);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section className="page-section">
      <header className="page-header">
        <h1>Users</h1>
        <p className="page-subtitle">Random user profiles from around the world</p>
      </header>

      <div className="users-grid">
        {users.map((u) => (
          <article key={u.id} className="user-card">
            <div className="user-card-header">
              <img
                src={u.picture.large}
                alt={`${u.name.first} ${u.name.last}`}
                className="user-avatar"
                loading="lazy"
              />
              <div className="user-nationality">{u.nat}</div>
            </div>

            <div className="user-card-body">
              <h3>
                {u.name.title}. {u.name.first} {u.name.last}
              </h3>
              <span className="user-username">@{u.login.username}</span>

              <div className="user-info-grid">
                <div className="user-info-item">
                  <span className="info-label">Email</span>
                  <span className="info-value">{u.email}</span>
                </div>
                <div className="user-info-item">
                  <span className="info-label">Phone</span>
                  <span className="info-value">{u.phone}</span>
                </div>
                <div className="user-info-item">
                  <span className="info-label">City</span>
                  <span className="info-value">{u.location.city}</span>
                </div>
                <div className="user-info-item">
                  <span className="info-label">Country</span>
                  <span className="info-value">{u.location.country}</span>
                </div>
                <div className="user-info-item">
                  <span className="info-label">Age</span>
                  <span className="info-value">{u.dob.age} years</span>
                </div>
                <div className="user-info-item">
                  <span className="info-label">Gender</span>
                  <span className="info-value capitalize">{u.gender}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

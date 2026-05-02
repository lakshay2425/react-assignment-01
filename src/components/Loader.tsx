import "./Loader.css";

export default function Loader() {
  return (
    <div className="loader-container">
      <div className="loader-spinner" />
      <p className="loader-text">Loading data…</p>
    </div>
  );
}

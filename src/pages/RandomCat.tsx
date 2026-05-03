import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import api from "../api/axiosInstance";
import type { Cat } from "../types";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import "./RandomCat.css";

const API_PATH = "/public/cats/cat/random";

/** Stat bar component for cat trait ratings (0-5) */
function StatBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="cat-stat">
      <span className="cat-stat-label">{label}</span>
      <div className="cat-stat-bar">
        <div className="cat-stat-fill" style={{ width: `${(value / 5) * 100}%` }} />
      </div>
      <span className="cat-stat-value">{value}/5</span>
    </div>
  );
}

export default function RandomCat() {
  const [cat, setCat] = useState<Cat | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCat = useCallback(async (controller?: AbortController) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get(API_PATH, {
        signal: controller?.signal,
      });
      setCat(data.data);
    } catch (err: unknown) {
      if (axios.isCancel(err)) return;
      setError(
        err instanceof Error ? err.message : "Failed to fetch cat data"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchCat(controller);
    return () => controller.abort();
  }, [fetchCat]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!cat) return null;

  return (
    <section className="page-section">
      <header className="page-header">
        <h1>Random Cat</h1>
        <p className="page-subtitle">Discover a new cat breed every time</p>
      </header>

      <div className="cat-container">
        <article className="cat-card">
          <div className="cat-image-wrap">
            <img src={cat.image} alt={cat.name} loading="lazy" />
          </div>

          <div className="cat-body">
            <div className="cat-header-row">
              <div>
                <h2 className="cat-name">{cat.name}</h2>
                <span className="cat-origin">{cat.origin}</span>
              </div>
              <button className="cat-refresh-btn" onClick={() => fetchCat()}>
                🔄 New Cat
              </button>
            </div>

            <p className="cat-temperament">{cat.temperament}</p>
            <p className="cat-description">{cat.description}</p>

            <div className="cat-meta-row">
              <span className="cat-meta-chip">🐾 {cat.weight.metric} kg</span>
              <span className="cat-meta-chip">❤️ {cat.life_span} years</span>
            </div>

            <div className="cat-stats-grid">
              <StatBar label="Adaptability" value={cat.adaptability} />
              <StatBar label="Affection" value={cat.affection_level} />
              <StatBar label="Energy" value={cat.energy_level} />
              <StatBar label="Intelligence" value={cat.intelligence} />
              <StatBar label="Social" value={cat.social_needs} />
              <StatBar label="Grooming" value={cat.grooming} />
            </div>

            {cat.wikipedia_url && (
              <a
                href={cat.wikipedia_url}
                target="_blank"
                rel="noreferrer"
                className="cat-wiki-link"
              >
                Learn more on Wikipedia →
              </a>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}

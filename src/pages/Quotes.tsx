import { useFetch } from "../hooks/useFetch";
import type { Quote } from "../types";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import "./Quotes.css";

const API_PATH = "/public/quotes?page=1&limit=10";

export default function Quotes() {
  const { data: quotes, loading, error } = useFetch<Quote>(API_PATH);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section className="page-section">
      <header className="page-header">
        <h1>Quotes</h1>
        <p className="page-subtitle">
          Wisdom and inspiration — one quote at a time
        </p>
      </header>

      <div className="quotes-grid">
        {quotes.map((q) => (
          <article key={q.id} className="quote-card">
            <blockquote className="quote-content">
              <span className="quote-mark">"</span>
              {q.content}
            </blockquote>
            <footer className="quote-footer">
              <span className="quote-author">— {q.author}</span>
              {q.tags.length > 0 && (
                <div className="quote-tags">
                  {q.tags.map((t) => (
                    <span key={t} className="quote-tag">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}

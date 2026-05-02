import { useFetch } from "../hooks/useFetch";
import type { Joke } from "../types";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import "./Jokes.css";

const API_URL =
  "https://api.freeapi.app/api/v1/public/randomjokes?limit=10&page=1";

export default function Jokes() {
  const { data: jokes, loading, error } = useFetch<Joke>(API_URL);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section className="page-section">
      <header className="page-header">
        <h1>Jokes</h1>
        <p className="page-subtitle">Have a laugh — random jokes served fresh</p>
      </header>

      <div className="jokes-list">
        {jokes.map((j, i) => (
          <article key={j.id} className="joke-card">
            <span className="joke-number">#{i + 1}</span>
            <p className="joke-content">{j.content}</p>
            {j.categories.length > 0 && (
              <div className="joke-categories">
                {j.categories.map((c) => (
                  <span key={c} className="joke-cat-tag">
                    {c}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

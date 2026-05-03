import { useFetch } from "../hooks/useFetch";
import type { Meal } from "../types";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import "./Meals.css";

const API_PATH = "/public/meals?page=1&limit=10";

/** Extract ingredients & measures from the meal object */
function getIngredients(meal: Meal): { ingredient: string; measure: string }[] {
  const list: { ingredient: string; measure: string }[] = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const meas = meal[`strMeasure${i}`];
    if (ing && typeof ing === "string" && ing.trim()) {
      list.push({
        ingredient: ing.trim(),
        measure: typeof meas === "string" ? meas.trim() : "",
      });
    }
  }
  return list;
}

export default function Meals() {
  const { data: meals, loading, error } = useFetch<Meal>(API_PATH);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section className="page-section">
      <header className="page-header">
        <h1>Meals</h1>
        <p className="page-subtitle">
          Explore recipes from around the world
        </p>
      </header>

      <div className="meals-grid">
        {meals.map((m) => {
          const ingredients = getIngredients(m);
          const tags = m.strTags
            ? m.strTags.split(",").filter(Boolean)
            : [];
          return (
            <article key={m.idMeal} className="meal-card">
              <div className="meal-img-wrap">
                <img src={m.strMealThumb} alt={m.strMeal} loading="lazy" />
                <div className="meal-badges">
                  <span className="meal-badge area">{m.strArea}</span>
                  <span className="meal-badge category">{m.strCategory}</span>
                </div>
              </div>

              <div className="meal-body">
                <h3 className="meal-title">{m.strMeal}</h3>

                {tags.length > 0 && (
                  <div className="meal-tags">
                    {tags.map((t) => (
                      <span key={t} className="meal-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="meal-ingredients">
                  <span className="meal-section-label">Ingredients</span>
                  <ul>
                    {ingredients.slice(0, 6).map((ing) => (
                      <li key={ing.ingredient}>
                        <span className="ing-name">{ing.ingredient}</span>
                        {ing.measure && (
                          <span className="ing-measure">{ing.measure}</span>
                        )}
                      </li>
                    ))}
                    {ingredients.length > 6 && (
                      <li className="ing-more">
                        +{ingredients.length - 6} more
                      </li>
                    )}
                  </ul>
                </div>

                <div className="meal-actions">
                  {m.strYoutube && (
                    <a
                      href={m.strYoutube}
                      target="_blank"
                      rel="noreferrer"
                      className="meal-link"
                    >
                      ▶ Watch
                    </a>
                  )}
                  {m.strSource && (
                    <a
                      href={m.strSource}
                      target="_blank"
                      rel="noreferrer"
                      className="meal-link primary"
                    >
                      Recipe
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

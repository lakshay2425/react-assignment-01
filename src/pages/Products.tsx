import { useFetch } from "../hooks/useFetch";
import type { Product } from "../types";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import "./Products.css";

const API_URL =
  "https://api.freeapi.app/api/v1/public/randomproducts?page=1&limit=10";

export default function Products() {
  const { data: products, loading, error } = useFetch<Product>(API_URL);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section className="page-section">
      <header className="page-header">
        <h1>Products</h1>
        <p className="page-subtitle">Browse our curated product catalogue</p>
      </header>

      <div className="products-grid">
        {products.map((p) => (
          <article key={p.id} className="product-card">
            <div className="product-img-wrap">
              <img src={p.thumbnail} alt={p.title} loading="lazy" />
              <span className="product-badge">{p.category}</span>
            </div>

            <div className="product-body">
              <h3 className="product-title">{p.title}</h3>
              <p className="product-brand">{p.brand}</p>
              <p className="product-desc">{p.description}</p>

              <div className="product-meta">
                <span className="product-price">${p.price.toFixed(2)}</span>
                <span className="product-discount">
                  -{p.discountPercentage}%
                </span>
              </div>

              <div className="product-footer">
                <div className="product-rating">
                  {"★".repeat(Math.round(p.rating))}
                  {"☆".repeat(5 - Math.round(p.rating))}
                  <span>{p.rating}</span>
                </div>
                <span
                  className={`product-stock ${p.stock < 20 ? "low" : ""}`}
                >
                  {p.stock} in stock
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

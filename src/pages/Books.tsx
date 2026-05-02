import { useFetch } from "../hooks/useFetch";
import type { Book } from "../types";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import "./Books.css";

const API_URL = "https://api.freeapi.app/api/v1/public/books?page=1&limit=10";

export default function Books() {
  const { data: books, loading, error } = useFetch<Book>(API_URL);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section className="page-section">
      <header className="page-header">
        <h1>Books</h1>
        <p className="page-subtitle">
          Discover books across genres and topics
        </p>
      </header>

      <div className="books-grid">
        {books.map((b) => {
          const info = b.volumeInfo;
          const sale = b.saleInfo;
          return (
            <article key={b.id} className="book-card">
              <div className="book-cover-wrap">
                {info.imageLinks?.thumbnail ? (
                  <img
                    src={info.imageLinks.thumbnail}
                    alt={info.title}
                    className="book-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="book-cover-placeholder">📖</div>
                )}
              </div>

              <div className="book-body">
                <h3 className="book-title">{info.title}</h3>
                {info.subtitle && (
                  <p className="book-subtitle">{info.subtitle}</p>
                )}

                {info.authors && (
                  <p className="book-authors">{info.authors.join(", ")}</p>
                )}

                {info.description && (
                  <p className="book-desc">{info.description}</p>
                )}

                <div className="book-meta">
                  {info.pageCount && (
                    <span className="book-pages">{info.pageCount} pages</span>
                  )}
                  {info.averageRating && (
                    <span className="book-rating">
                      ★ {info.averageRating}/5
                    </span>
                  )}
                  {info.categories?.[0] && (
                    <span className="book-category">{info.categories[0]}</span>
                  )}
                </div>

                {sale?.retailPrice && (
                  <span className="book-price">
                    {sale.retailPrice.currencyCode === "INR" ? "₹" : "$"}
                    {sale.retailPrice.amount.toFixed(2)}
                  </span>
                )}

                <div className="book-actions">
                  {info.previewLink && (
                    <a
                      href={info.previewLink}
                      target="_blank"
                      rel="noreferrer"
                      className="book-link"
                    >
                      Preview
                    </a>
                  )}
                  {sale?.buyLink && (
                    <a
                      href={sale.buyLink}
                      target="_blank"
                      rel="noreferrer"
                      className="book-link primary"
                    >
                      Buy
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

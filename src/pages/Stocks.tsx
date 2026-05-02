import { useFetch } from "../hooks/useFetch";
import type { Stock } from "../types";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import "./Stocks.css";

const API_URL = "https://api.freeapi.app/api/v1/public/stocks?page=1&limit=2";

export default function Stocks() {
  const { data: stocks, loading, error } = useFetch<Stock>(API_URL);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section className="page-section">
      <header className="page-header">
        <h1>Stocks</h1>
        <p className="page-subtitle">Market snapshot — key stock metrics</p>
      </header>

      <div className="stocks-list">
        {stocks.map((s) => (
          <article key={s.Symbol} className="stock-card">
            <div className="stock-card-top">
              <div>
                <h3 className="stock-name">{s.Name}</h3>
                <span className="stock-symbol">{s.Symbol}</span>
              </div>
              <span className="stock-price">{s.CurrentPrice}</span>
            </div>

            <div className="stock-metrics">
              <div className="metric">
                <span className="metric-label">Market Cap</span>
                <span className="metric-value">{s.MarketCap}</span>
              </div>
              <div className="metric">
                <span className="metric-label">P/E Ratio</span>
                <span className="metric-value">{s.StockPE}</span>
              </div>
              <div className="metric">
                <span className="metric-label">Book Value</span>
                <span className="metric-value">{s.BookValue}</span>
              </div>
              <div className="metric">
                <span className="metric-label">52W High/Low</span>
                <span className="metric-value">{s.HighLow}</span>
              </div>
              <div className="metric">
                <span className="metric-label">ROCE</span>
                <span className="metric-value highlight">{s.ROCE}</span>
              </div>
              <div className="metric">
                <span className="metric-label">ROE</span>
                <span className="metric-value highlight">{s.ROE}</span>
              </div>
              <div className="metric">
                <span className="metric-label">Dividend Yield</span>
                <span className="metric-value">{s.DividendYield}</span>
              </div>
              <div className="metric">
                <span className="metric-label">Face Value</span>
                <span className="metric-value">{s.FaceValue}</span>
              </div>
              <div className="metric">
                <span className="metric-label">ISIN</span>
                <span className="metric-value mono">{s.ISIN}</span>
              </div>
              <div className="metric">
                <span className="metric-label">Listing Date</span>
                <span className="metric-value">{s.ListingDate}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

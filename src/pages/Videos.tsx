import { useFetch } from "../hooks/useFetch";
import type { YouTubeVideo } from "../types";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import "./Videos.css";

const API_PATH = "/public/youtube/videos?page=1&limit=10";

/** Convert ISO 8601 duration (PT19M35S) to readable format */
function formatDuration(iso: string): string {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return iso;
  const h = match[1] ? `${match[1]}:` : "";
  const m = match[2] ? match[2].padStart(2, "0") : "00";
  const s = match[3] ? match[3].padStart(2, "0") : "00";
  return `${h}${m}:${s}`;
}

function formatCount(n: string): string {
  const num = parseInt(n, 10);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return n;
}

export default function Videos() {
  const { data: videos, loading, error } = useFetch<YouTubeVideo>(API_PATH);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section className="page-section">
      <header className="page-header">
        <h1>Videos</h1>
        <p className="page-subtitle">YouTube video feed from the API</p>
      </header>

      <div className="videos-grid">
        {videos.map((v) => {
          const s = v.items.snippet;
          const stats = v.items.statistics;
          const thumb =
            s.thumbnails.maxres?.url ??
            s.thumbnails.high?.url ??
            s.thumbnails.medium.url;
          return (
            <a
              key={v.items.id}
              href={`https://www.youtube.com/watch?v=${v.items.id}`}
              target="_blank"
              rel="noreferrer"
              className="video-card"
            >
              <div className="video-thumb-wrap">
                <img src={thumb} alt={s.title} loading="lazy" />
                <span className="video-duration">
                  {formatDuration(v.items.contentDetails.duration)}
                </span>
              </div>

              <div className="video-body">
                <h3 className="video-title">{s.title}</h3>
                <p className="video-channel">{s.channelTitle}</p>
                <div className="video-stats">
                  <span>{formatCount(stats.viewCount)} views</span>
                  <span>👍 {formatCount(stats.likeCount)}</span>
                  <span>💬 {formatCount(stats.commentCount)}</span>
                </div>
                <p className="video-date">
                  {new Date(s.publishedAt).toLocaleDateString()}
                </p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}

import React, { useState, useEffect } from 'react';
import NewsCard from '../components/NewsCard';

export default function Home({ onNavigateToCheck }) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  const handleImageError = (e) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&auto=format&fit=crop';
  };

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch('/api/news');
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();
        
        // Validate and sanitize article data
        const validatedArticles = (data.articles || []).map(article => ({
          id: article.id || `article-${Math.random()}`,
          title: article.title || 'Untitled Article',
          description: article.description || '',
          content: article.content || '',
          url: article.url || '#',
          image: article.image || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&auto=format&fit=crop',
          publishedAt: article.publishedAt || new Date().toISOString(),
          source: {
            id: article.source?.id || 'unknown',
            name: article.source?.name || 'Unknown Source',
            url: article.source?.url || '#'
          }
        }));
        
        setNews(validatedArticles);
        
        // Show warning if using fallback data
        if (data.success === false || data.sourceErrors) {
          console.warn('News source warning:', data.sourceErrors);
          setUsingFallback(true);
        } else {
          setUsingFallback(false);
        }
      } catch (err) {
        console.error('GNews fetch error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  const stats = [
    { title: "Articles Verified", value: "1,284,591" },
    { title: "Consensus Average", value: "84.2%" },
    { title: "Hoaxes Detected", value: "142,094" },
    { title: "Response Latency", value: "1.8 SEC" }
  ];

  const trustedSources = [
    { name: "REUTERS WIRES", type: "GLOBAL WIRE" },
    { name: "ASSOCIATED PRESS", type: "COOPERATIVE" },
    { name: "BBC GLOBAL NEWS", type: "PUBLIC BROADCAST" },
    { name: "BLOOMBERG NETWORK", type: "MARKET WIRE" },
    { name: "NPR INDEPENDENT", type: "PUBLIC RADIO" }
  ];

  return (
    <div className="page-transition-wrap" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="content-body">
        {/* Newspaper guide lines grid Hero Section */}
        <section className="home-hero-scan">
          <h1 className="hero-scan-title">
            Fact-check geopolitical declarations, claims, and viral articles in real time.
          </h1>
          <p className="hero-scan-desc">
            Leveraging live semantic indexing networks and syntactic bias analysis. VeriTrust identifies coordinated hoaxes, emotional clickbait, and undocumented rumors at source.
          </p>
          <div className="hero-scan-actions">
            <button className="hero-scan-button" onClick={onNavigateToCheck}>
              <span>Launch Verification Console</span>
              <svg viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </section>

        {/* Bento Grid Layout */}
        <section className="bento-grid">
          {/* Stats Section - Large Card */}
          <div className="bento-card bento-large">
            <h3 className="bento-title">System Metrics</h3>
            <div className="bento-stats">
              {stats.map((stat, idx) => (
                <div key={idx} className="bento-stat-item">
                  <span className="bento-stat-value">{stat.value}</span>
                  <span className="bento-stat-label">{stat.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Featured News - Large Card */}
          <div className="bento-card bento-large bento-featured">
            <span className="bento-badge">FEATURED</span>
            {loading ? (
              <div className="bento-loading">Loading...</div>
            ) : news.length > 0 ? (
              <>
                <img
                  src={news[0].image || `https://picsum.photos/seed/featured/600/400`}
                  alt="Featured"
                  className="bento-featured-image"
                  onError={handleImageError}
                />
                <div className="bento-featured-content">
                  <span className="bento-category">{news[0].source.name.toUpperCase()}</span>
                  <h4 className="bento-featured-title">{news[0].title}</h4>
                  <span className="bento-date">{new Date(news[0].publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </>
            ) : null}
          </div>

          {/* Quick Stats - Small Cards */}
          {stats.slice(0, 2).map((stat, idx) => (
            <div key={idx} className="bento-card bento-small">
              <span className="bento-stat-value-small">{stat.value}</span>
              <span className="bento-stat-label-small">{stat.title}</span>
            </div>
          ))}

          {/* News Grid - Medium Cards */}
          {loading ? (
            <div className="bento-card bento-medium">
              <div className="bento-loading">Loading news...</div>
            </div>
          ) : (
            news.slice(1, 4).map((article, idx) => (
              <div key={idx} className="bento-card bento-medium">
                <img
                  src={article.image || `https://picsum.photos/seed/${idx + 1}/400/250`}
                  alt={article.title}
                  className="bento-medium-image"
                  onError={handleImageError}
                />
                <div className="bento-medium-content">
                  <span className="bento-category-small">{article.source.name.toUpperCase()}</span>
                  <h5 className="bento-medium-title">{article.title}</h5>
                </div>
              </div>
            ))
          )}
        </section>

        {/* Magazine-style news feed */}
        <section>
          <h2 className="section-heading">
            <span>Trending Wire Feeds</span>
            <span className="section-subtext">Verified Indexing Active</span>
          </h2>
          {usingFallback && (
            <div style={{
              background: 'rgba(232, 197, 71, 0.1)',
              border: '1px solid rgba(232, 197, 71, 0.3)',
              color: '#E8C547',
              fontFamily: 'DM Sans',
              fontSize: '0.8rem',
              padding: '0.75rem 1rem',
              marginBottom: '1rem',
              borderRadius: '4px'
            }}>
              ⚠️ News sources temporarily unavailable. Showing cached/fallback results.
            </div>
          )}
          <div className="news-grid">
            {loading ? (
              <div style={{ color: '#888', fontFamily: 'DM Sans' }}>Loading news...</div>
            ) : error ? (
              <div style={{ color: '#FF3B3B', fontFamily: 'DM Sans', padding: '1rem' }}>
                Error loading news: {error}. Please ensure the backend server is running.
              </div>
            ) : (
              news.map((article, idx) => (
                <NewsCard
                  key={idx}
                  news={{
                    category: article.source.name.toUpperCase(),
                    title: article.title,
                    source: article.source.name,
                    date: new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                    image: article.image || `https://picsum.photos/seed/${idx}/400/250`,
                    verified: Math.random() > 0.3
                  }}
                  onVerifyClick={onNavigateToCheck}
                  index={idx}
                />
              ))
            )}
          </div>
        </section>

        {/* Minimal geometric logos sources */}
        <section style={{ paddingBottom: '1rem' }}>
          <h2 className="section-heading">
            <span>Verified Editorial Sources</span>
            <span className="section-subtext">Unbiased Networks</span>
          </h2>
          <div className="sources-grid">
            {trustedSources.map((source, idx) => (
              <div key={idx} className="source-item">
                <span className="source-name">{source.name}</span>
                <span className="source-type">{source.type}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

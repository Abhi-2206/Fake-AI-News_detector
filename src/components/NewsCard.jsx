import React from 'react';
import { motion } from 'framer-motion';

export default function NewsCard({ news, onVerifyClick, index }) {
  const trustScore = news.trustScore || (news.verified ? 85 : 45);
  const aiConfidence = news.aiConfidence || (news.verified ? 92 : 67);
  
  const handleImageError = (e) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&auto=format&fit=crop';
  };

  return (
    <motion.div
      className="news-card glass-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div className="news-card-image-wrap">
        <img
          src={news.image}
          alt={news.title}
          className="news-card-image"
          onError={handleImageError}
        />
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          background: 'rgba(232, 197, 71, 0.95)',
          color: '#000',
          fontSize: '0.6rem',
          fontWeight: '700',
          letterSpacing: '2px',
          padding: '4px 10px',
          fontFamily: 'DM Sans, sans-serif',
          backdropFilter: 'blur(10px)',
          borderRadius: '4px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
        }}>
          {news.category}
        </div>
        <div style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          background: 'rgba(5, 5, 5, 0.85)',
          color: '#E8C547',
          fontSize: '0.65rem',
          fontWeight: '700',
          letterSpacing: '1px',
          padding: '4px 8px',
          fontFamily: 'DM Sans, sans-serif',
          backdropFilter: 'blur(10px)',
          borderRadius: '4px',
          border: '1px solid rgba(232, 197, 71, 0.3)'
        }}>
          {trustScore}% TRUST
        </div>
      </div>
      <div className="news-card-content">
        <div className="news-card-meta">
          <span className="news-card-source">{news.source}</span>
          <span>•</span>
          <span>{news.date}</span>
          <span>•</span>
          <span style={{ color: 'var(--accent-gold)' }}>AI: {aiConfidence}%</span>
        </div>
        <h3 className="news-card-title">{news.title}</h3>
        <div style={{marginTop: '0.75rem'}}>
          {news.verified ? (
            <motion.div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.65rem',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: '700',
                letterSpacing: '1.5px',
                padding: '5px 12px',
                borderRadius: '4px',
                background: 'rgba(16, 185, 129, 0.15)',
                color: '#10B981',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                textTransform: 'uppercase',
                boxShadow: '0 0 20px rgba(16, 185, 129, 0.3), 0 0 40px rgba(16, 185, 129, 0.1)',
                animation: 'emeraldGlow 2s ease-in-out infinite'
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>VERIFIED REAL</span>
            </motion.div>
          ) : (
            <motion.div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.65rem',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: '700',
                letterSpacing: '1.5px',
                padding: '5px 12px',
                borderRadius: '4px',
                background: 'rgba(220, 38, 38, 0.15)',
                color: '#DC2626',
                border: '1px solid rgba(220, 38, 38, 0.4)',
                textTransform: 'uppercase',
                boxShadow: '0 0 20px rgba(220, 38, 38, 0.3)',
                animation: 'crimsonPulse 2s ease-in-out infinite'
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
              <span>UNVERIFIED</span>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

import React from 'react';

export default function AnalysisResult({ result }) {
  const getVerdictClass = () => {
    if (result.verdict === 'REAL') return 'real';
    if (result.verdict === 'FAKE') return 'fake';
    return 'warning';
  };

  const getScoreClass = () => {
    if (result.verdict === 'REAL') return 'real';
    if (result.verdict === 'FAKE') return 'fake';
    return 'warning';
  };

  const sourceTrustScore = result.sourceTrustScore || (result.verdict === 'REAL' ? 88 : 42);

  return (
    <div className="layered-panel-glow" style={{ marginTop: '2rem' }}>
      <div style={{ padding: '2rem' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '2rem',
          gap: '2rem'
        }}>
          <div style={{ flex: 1 }}>
            <span style={{
              fontSize: '0.65rem',
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: '700',
              letterSpacing: '2px',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '0.75rem'
            }}>
              VERDICT
            </span>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              background: result.verdict === 'REAL' ? 'rgba(16, 185, 129, 0.15)' : result.verdict === 'FAKE' ? 'rgba(220, 38, 38, 0.15)' : 'rgba(245, 158, 11, 0.15)',
              border: `1px solid ${result.verdict === 'REAL' ? 'rgba(16, 185, 129, 0.4)' : result.verdict === 'FAKE' ? 'rgba(220, 38, 38, 0.4)' : 'rgba(245, 158, 11, 0.4)'}`,
              boxShadow: result.verdict === 'REAL' ? '0 0 20px rgba(16, 185, 129, 0.3)' : result.verdict === 'FAKE' ? '0 0 20px rgba(220, 38, 38, 0.3)' : '0 0 20px rgba(245, 158, 11, 0.3)'
            }}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={result.verdict === 'REAL' ? '#10B981' : result.verdict === 'FAKE' ? '#DC2626' : '#F59E0B'} strokeWidth="3">
                {result.verdict === 'REAL' ? <polyline points="20 6 9 17 4 12" /> : result.verdict === 'FAKE' ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></> : <circle cx="12" cy="12" r="10" />}
              </svg>
              <span style={{
                fontSize: '1.25rem',
                fontWeight: '800',
                fontFamily: 'DM Sans, sans-serif',
                color: result.verdict === 'REAL' ? '#10B981' : result.verdict === 'FAKE' ? '#DC2626' : '#F59E0B'
              }}>
                {result.verdict}
              </span>
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <span style={{
              fontSize: '0.65rem',
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: '700',
              letterSpacing: '2px',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '0.75rem'
            }}>
              CREDIBILITY SCORE
            </span>
            <div style={{
              fontSize: '2.5rem',
              fontWeight: '900',
              fontFamily: 'Playfair Display, serif',
              background: 'linear-gradient(135deg, #E8C547, #F5D76E)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '0.5rem'
            }}>
              {result.score}%
            </div>
            <div style={{
              height: '6px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '3px',
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100%',
                width: `${result.score}%`,
                background: 'linear-gradient(90deg, #DC2626, #F59E0B, #10B981)',
                borderRadius: '3px',
                transition: 'width 1s ease-out'
              }} />
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <span style={{
              fontSize: '0.65rem',
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: '700',
              letterSpacing: '2px',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '0.75rem'
            }}>
              SOURCE TRUST
            </span>
            <div style={{
              fontSize: '2.5rem',
              fontWeight: '900',
              fontFamily: 'Playfair Display, serif',
              color: 'var(--text-primary)',
              marginBottom: '0.5rem'
            }}>
              {sourceTrustScore}%
            </div>
            <div style={{
              height: '6px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '3px',
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100%',
                width: `${sourceTrustScore}%`,
                background: 'var(--accent-gold)',
                borderRadius: '3px',
                transition: 'width 1s ease-out'
              }} />
            </div>
          </div>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.03)',
          borderRadius: '8px',
          padding: '1.5rem',
          marginBottom: '2rem',
          border: '1px solid var(--border-color)'
        }}>
          <h3 style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '0.75rem',
            fontWeight: '700',
            letterSpacing: '2px',
            color: 'var(--accent-gold)',
            textTransform: 'uppercase',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
            AI Analysis Explanation
          </h3>
          <p style={{
            fontSize: '0.95rem',
            lineHeight: '1.7',
            color: 'var(--text-secondary)',
            fontFamily: 'DM Sans, sans-serif'
          }}>
            {result.explanation}
          </p>
        </div>

        <div>
          <h3 style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '0.75rem',
            fontWeight: '700',
            letterSpacing: '2px',
            color: result.verdict === 'FAKE' ? '#DC2626' : 'var(--accent-gold)',
            textTransform: 'uppercase',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
              <line x1="4" y1="22" x2="4" y2="15" />
            </svg>
            Analysis Flags
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {result.flags.map((flag, idx) => (
              <div key={idx} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1rem',
                borderRadius: '8px',
                background: flag.level === 'danger' ? 'rgba(220, 38, 38, 0.1)' : flag.level === 'warning' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                border: `1px solid ${flag.level === 'danger' ? 'rgba(220, 38, 38, 0.3)' : flag.level === 'warning' ? 'rgba(245, 158, 11, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`
              }}>
                <span style={{ fontSize: '1.5rem' }}>{flag.icon}</span>
                <div style={{ flex: 1 }}>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    letterSpacing: '1px',
                    color: flag.level === 'danger' ? '#DC2626' : flag.level === 'warning' ? '#F59E0B' : '#10B981',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '0.25rem',
                    fontFamily: 'DM Sans, sans-serif'
                  }}>
                    {flag.title}
                  </span>
                  <span style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    fontFamily: 'DM Sans, sans-serif'
                  }}>
                    {flag.text}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

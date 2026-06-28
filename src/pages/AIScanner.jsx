import React, { useState, useEffect } from 'react';
import AnalysisResult from '../components/AnalysisResult';

export default function CheckNews({ theme }) {
  const [activeTab, setActiveTab] = useState('text');
  const [inputText, setInputText] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState(null);
  const [analysisError, setAnalysisError] = useState(null);

  const loadingPhrases = [
    "PARSING SOURCE SYNTAX & STRUCTURAL STYLE...",
    "CROSS-REFERENCING URL REGISTRATION METADATA...",
    "MATCHING CLAIMS WITH GLOBAL CONSENSUS INDEX TABLES...",
    "RUNNING SEMANTIC TONE & BIAS SCAN...",
    "ASSEMBLING SYSTEM SAFETY REPORT FILE..."
  ];

  const mockAnalyses = [
    {
      verdict: "REAL",
      score: 94,
      explanation: "This content aligns seamlessly with verified news dispatches published by the Associated Press, Reuters, and BBC News. The author is a recognized reporter, primary source links are fully integrated and functional, and the lexical choice remains strictly neutral and objective.",
      flags: [
        { title: "SOURCE CLEARANCE", icon: "✅", text: "Cross-verified with 4+ global media partners", level: "safe" },
        { title: "TONE METRICS", icon: "✅", text: "Neutral, non-sensationalist headline framing", level: "safe" },
        { title: "CITATION VERIFY", icon: "✅", text: "Citations point to original, peer-reviewed study files", level: "safe" }
      ]
    },
    {
      verdict: "SUSPICIOUS",
      score: 52,
      explanation: "The article references a real core event but surrounds it with unverified, highly speculative context. It utilizes clickbait headers designed to provoke emotional reactions. Major press outlets are currently classifying these specific details as unconfirmed rumors.",
      flags: [
        { title: "MISSING CITATIONS", icon: "⚠️", text: "Missing primary source links or direct attributions", level: "warning" },
        { title: "EMOTIONAL BIAS", icon: "⚠️", text: "High density of emotional triggers and subjective adjectives", level: "warning" },
        { title: "HEADLINE FRAUD", icon: "⚠️", text: "Headline overstates the findings of the referenced event", level: "warning" }
      ]
    },
    {
      verdict: "FAKE",
      score: 15,
      explanation: "This text contains thoroughly debunked conspiracy theories and falsified health claims. Independent global fact-checkers (including Snopes and PolitiFact) have classified these assertions as entirely fabricated. The hosting site is connected to known coordinated disinformation vectors.",
      flags: [
        { title: "BLACKLISTED DOMAIN", icon: "🚨", text: "Domain resides on global media blacklist catalogs", level: "danger" },
        { title: "ANONYMOUS SOURCE", icon: "🚨", text: "Anonymous author credentials and lack of editorial peer review", level: "danger" },
        { title: "SCIENTIFIC CONSENSUS", icon: "🚨", text: "Claims contradict established, verifiable scientific consensus", level: "danger" }
      ]
    }
  ];

  const handleAnalyze = async () => {
    let target = "";
    if (activeTab === 'text') target = inputText;
    else if (activeTab === 'url') target = urlInput;
    else target = uploadedFile ? uploadedFile.name : "";

    if (!target.trim()) return;

    setIsAnalyzing(true);
    setLoadingStep(0);
    setResult(null);
    setAnalysisError(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: target })
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      setResult({
        verdict: data.verdict,
        score: data.credibility_score,
        explanation: data.reason,
        flags: data.red_flags.map(flag => ({
          title: "RED FLAG",
          icon: "🚨",
          text: flag,
          level: data.verdict === "FAKE" ? "danger" : data.verdict === "SUSPICIOUS" ? "warning" : "safe"
        }))
      });
    } catch (err) {
      console.error('Analysis error:', err);
      setAnalysisError(err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Loading steps timeline
  useEffect(() => {
    if (!isAnalyzing) return;

    if (loadingStep < loadingPhrases.length) {
      const timer = setTimeout(() => {
        setLoadingStep(prev => prev + 1);
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [isAnalyzing, loadingStep]);

  // Fake drag & drop trigger
  const triggerFakeUpload = () => {
    setUploadedFile({
      name: "article_verification_document.pdf",
      size: "1.8 MB"
    });
  };

  return (
    <div className="page-transition-wrap" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="content-body">
        <div className="page-title-section">
          <h1 className="page-title">Claims Verification Console</h1>
          <p className="page-subtitle">Paste articles, enter publication links, or upload documents to cross-examine claims against real-time factual indexes.</p>
        </div>

        <div style={{ maxWidth: '100%', padding: '2rem 3rem' }}>
          <div className="check-news-card" style={{
            background: theme === 'dark' ? '#1A1A1A' : '#FFFFFF',
            border: theme === 'dark' ? '1px solid #2A2A2A' : '1px solid rgba(0,0,0,0.08)'
          }}>
          {/* Tabs header */}
          <div style={{
            display: 'flex',
            gap: '0',
            borderBottom: theme === 'dark' ? '1px solid #2A2A2A' : '1px solid rgba(0,0,0,0.1)',
            marginBottom: '1.5rem'
          }}>
            {['PASTE TEXT', 'ARTICLE URL', 'UPLOAD FILE'].map((tab, i) => (
              <button
                key={i}
                onClick={() => { if (!isAnalyzing) { setActiveTab(i === 0 ? 'text' : i === 1 ? 'url' : 'file'); setResult(null); } }}
                style={{
                  background: 'transparent',
                  border: 'none',
                  borderBottom: (activeTab === 'text' && i === 0) || (activeTab === 'url' && i === 1) || (activeTab === 'file' && i === 2) ? '2px solid #E8C547' : '2px solid transparent',
                  color: (activeTab === 'text' && i === 0) || (activeTab === 'url' && i === 1) || (activeTab === 'file' && i === 2) ? '#E8C547' : '#555',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  letterSpacing: '1.5px',
                  padding: '0.85rem 1.75rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  marginBottom: '-1px'
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Dynamic input render */}
          <div style={{ minHeight: '180px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {activeTab === 'text' && (
              <div>
                <textarea
                  style={{
                    width: '100%',
                    minHeight: '200px',
                    background: theme === 'dark' ? '#0A0A0A' : '#FFFFFF',
                    border: theme === 'dark' ? '1px solid #2A2A2A' : '1px solid rgba(0,0,0,0.15)',
                    borderRadius: '4px',
                    color: theme === 'dark' ? '#E0E0E0' : '#1A1A1A',
                    fontFamily: 'Courier New, monospace',
                    fontSize: '0.9rem',
                    padding: '1.25rem',
                    resize: 'vertical',
                    transition: 'border-color 0.2s ease',
                    outline: 'none',
                    lineHeight: '1.6'
                  }}
                  placeholder="Example: Scientists announce they have synthesized a compound capable of reversing clinical aging signs entirely in 24 hours..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  disabled={isAnalyzing}
                  onFocus={(e) => e.target.style.borderColor = theme === 'dark' ? '#E8C547' : '#B8960A'}
                  onBlur={(e) => e.target.style.borderColor = theme === 'dark' ? '#2A2A2A' : 'rgba(0,0,0,0.15)'}
                />
              </div>
            )}

            {activeTab === 'url' && (
              <div>
                <input
                  style={{
                    width: '100%',
                    background: theme === 'dark' ? '#0A0A0A' : '#FFFFFF',
                    border: theme === 'dark' ? '1px solid #2A2A2A' : '1px solid rgba(0,0,0,0.15)',
                    borderRadius: '4px',
                    color: theme === 'dark' ? '#E0E0E0' : '#1A1A1A',
                    fontFamily: 'Courier New, monospace',
                    fontSize: '0.9rem',
                    padding: '1.25rem',
                    outline: 'none',
                    transition: 'border-color 0.2s ease'
                  }}
                  type="url"
                  placeholder="https://www.independentnewsfeed.org/articles/fusion-energy-records"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  disabled={isAnalyzing}
                  onFocus={(e) => e.target.style.borderColor = theme === 'dark' ? '#E8C547' : '#B8960A'}
                  onBlur={(e) => e.target.style.borderColor = theme === 'dark' ? '#2A2A2A' : 'rgba(0,0,0,0.15)'}
                />
              </div>
            )}

            {activeTab === 'file' && (
              <div>
                {uploadedFile ? (
                  <div
                    className="glass-card"
                    style={{
                      border: '2px solid rgba(232, 197, 71, 0.5)',
                      borderRadius: '12px',
                      padding: '3rem',
                      textAlign: 'center',
                      background: theme === 'dark' ? 'rgba(20, 20, 20, 0.8)' : 'rgba(255, 255, 255, 0.9)',
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                    onClick={() => setUploadedFile(null)}
                  >
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '1px',
                      background: 'linear-gradient(90deg, transparent, rgba(232, 197, 71, 0.5), transparent)'
                    }} />
                    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#E8C547" strokeWidth="1.5" style={{ marginBottom: '1rem' }}>
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span style={{ fontWeight: '700', color: '#E8C547', fontSize: '1.1rem', fontFamily: 'DM Sans, sans-serif' }}>{uploadedFile.name}</span>
                    <span style={{ fontSize: '0.8rem', color: '#888', display: 'block', marginTop: '0.5rem', fontFamily: 'DM Sans, sans-serif' }}>{uploadedFile.size} • CLICK TO RESET</span>
                  </div>
                ) : (
                  <div
                    className="glass-card"
                    style={{
                      border: '2px dashed rgba(232, 197, 71, 0.3)',
                      borderRadius: '12px',
                      padding: '3rem',
                      textAlign: 'center',
                      background: theme === 'dark' ? 'rgba(20, 20, 20, 0.6)' : 'rgba(255, 255, 255, 0.7)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                    onClick={triggerFakeUpload}
                    onMouseEnter={(e) => {
                      e.target.style.borderColor = 'rgba(232, 197, 71, 0.6)';
                      e.target.style.background = theme === 'dark' ? 'rgba(20, 20, 20, 0.8)' : 'rgba(255, 255, 255, 0.9)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.borderColor = 'rgba(232, 197, 71, 0.3)';
                      e.target.style.background = theme === 'dark' ? 'rgba(20, 20, 20, 0.6)' : 'rgba(255, 255, 255, 0.7)';
                    }}
                  >
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '1px',
                      background: 'linear-gradient(90deg, transparent, rgba(232, 197, 71, 0.3), transparent)'
                    }} />
                    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="rgba(232, 197, 71, 0.6)" strokeWidth="1.5" style={{ marginBottom: '1rem' }}>
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                    <span style={{ fontWeight: '700', color: theme === 'dark' ? '#E0E0E0' : '#1A1A1A', fontSize: '1.1rem', fontFamily: 'DM Sans, sans-serif' }}>DROP FILE OR CLICK TO UPLOAD</span>
                    <span style={{ fontSize: '0.8rem', color: '#888', display: 'block', marginTop: '0.5rem', fontFamily: 'DM Sans, sans-serif' }}>PDF, DOCX or TXT • MAX SIZE: 15MB</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Trigger button */}
          <button
            style={{
              width: '100%',
              padding: '1rem',
              background: '#E8C547',
              color: '#000',
              border: 'none',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.75rem',
              fontWeight: '700',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              marginTop: '1rem',
              transition: 'all 0.2s ease'
            }}
            onClick={handleAnalyze}
            disabled={isAnalyzing || (activeTab === 'text' && !inputText.trim()) || (activeTab === 'url' && !urlInput.trim()) || (activeTab === 'file' && !uploadedFile)}
            onMouseEnter={(e) => { if (!e.target.disabled) e.target.style.background = '#F5D76E'; e.target.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={(e) => { if (!e.target.disabled) e.target.style.background = '#E8C547'; e.target.style.transform = 'translateY(0)'; }}
          >
            {isAnalyzing ? 'ANALYZING...' : 'RUN FACT CONSENSUS AUDIT'}
          </button>

          {/* Tech logger list */}
          {isAnalyzing && (
            <div className="scanner-loader-panel" style={{ marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              <div className="scanner-steps-list">
                {loadingPhrases.map((phrase, idx) => {
                  const isActive = idx === loadingStep;
                  const isCompleted = idx < loadingStep;
                  return (
                    <div key={idx} className={`scanner-step-line ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                      <div className="scanner-step-icon" style={{ borderColor: isCompleted ? 'var(--success-green)' : isActive ? 'var(--accent-gold)' : 'var(--border-color)' }}>
                        {isCompleted ? "✓" : isActive ? "❖" : "•"}
                      </div>
                      <span style={{ color: isCompleted ? 'var(--success-green)' : isActive ? 'var(--accent-gold)' : 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: '800' }}>
                        {phrase}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Dummy result section shown by default */}
        <div style={{
          marginTop: '2rem',
          border: theme === 'dark' ? '1px solid #2A2A2A' : '1px solid rgba(0,0,0,0.1)',
          borderLeft: '3px solid #2ECC71',
          padding: '1.5rem',
          background: theme === 'dark' ? '#0D0D0D' : '#FFFFFF'
        }}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem'}}>
            <span style={{color:'#2ECC71', fontFamily:'DM Sans', fontSize:'0.7rem', letterSpacing:'2px'}}>✓ ANALYSIS COMPLETE</span>
            <span style={{color:'#E8C547', fontFamily:'DM Sans', fontSize:'0.7rem', letterSpacing:'1px'}}>
              CREDIBILITY SCORE — <strong style={{fontSize:'1.2rem', fontFamily:'Playfair Display'}}>78/100</strong>
            </span>
          </div>

          {/* Credibility bar */}
          <div style={{background: theme === 'dark' ? '#1A1A1A' : 'rgba(0,0,0,0.1)', height:'6px', borderRadius:'3px', marginBottom:'1.5rem'}}>
            <div style={{width:'78%', height:'100%', background:'linear-gradient(90deg, #FF3B3B, #E8C547, #2ECC71)', borderRadius:'3px'}}/>
          </div>

          <h3 style={{fontFamily:'Playfair Display', color: theme === 'dark' ? '#fff' : '#1A1A1A', marginBottom:'0.75rem', fontSize:'1.1rem'}}>
            Claim appears credible with minor unverified details
          </h3>
          <p style={{color: theme === 'dark' ? '#888' : '#555', fontFamily:'DM Sans', fontSize:'0.85rem', lineHeight:'1.7'}}>
            The core assertion is supported by indexed sources. However, specific numerical claims remain unverified against primary databases. Recommend cross-referencing with Reuters and AP wire feeds.
          </p>

          {/* Red flags */}
          <div style={{marginTop:'1rem'}}>
            <span style={{color:'#FF3B3B', fontFamily:'DM Sans', fontSize:'0.65rem', letterSpacing:'2px'}}>⚠ RED FLAGS</span>
            <div style={{marginTop:'0.5rem', display:'flex', gap:'0.5rem', flexWrap:'wrap'}}>
              {['Unverified statistics', 'Anonymous source cited'].map((flag, i) => (
                <span key={i} style={{
                  background:'rgba(255,59,59,0.1)',
                  border:'1px solid rgba(255,59,59,0.3)',
                  color:'#FF3B3B',
                  fontSize:'0.7rem',
                  padding:'3px 10px',
                  fontFamily:'DM Sans'
                }}>{flag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Modular Analysis Result report */}
        {analysisError && !isAnalyzing && (
          <div style={{
            marginTop: '2rem',
            border: theme === 'dark' ? '1px solid #2A2A2A' : '1px solid rgba(0,0,0,0.1)',
            borderLeft: '3px solid #FF3B3B',
            padding: '1.5rem',
            background: theme === 'dark' ? '#0D0D0D' : '#FFFFFF'
          }}>
            <span style={{color:'#FF3B3B', fontFamily:'DM Sans', fontSize:'0.7rem', letterSpacing:'2px'}}>⚠ ANALYSIS FAILED</span>
            <p style={{color: theme === 'dark' ? '#888' : '#555', fontFamily:'DM Sans', fontSize:'0.85rem', lineHeight:'1.7', marginTop:'0.5rem'}}>
              Error: {analysisError}. Please ensure the backend server is running.
            </p>
          </div>
        )}
        {result && !isAnalyzing && (
          <AnalysisResult result={result} />
        )}
        </div>
      </div>
    </div>
  );
}

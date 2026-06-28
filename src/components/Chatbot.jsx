import { useState } from 'react';

export default function Chatbot({ isDarkMode }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am VeriTrust AI. Ask me anything about fake news, media literacy, or current events.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: input,
          history: messages
        })
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Chat service unavailable');
      }

      const botMsg = { role: 'assistant', content: data.response };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      const errorMsg = { role: 'assistant', content: 'The AI service is temporarily unavailable. Please try again later.' };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 1000 }}>
      {/* Chat window */}
      {open && (
        <div style={{
          width: '340px',
          height: '450px',
          background: isDarkMode ? '#111' : '#fff',
          border: `1px solid ${isDarkMode ? '#2A2A2A' : 'rgba(0,0,0,0.1)'}`,
          borderRadius: '8px',
          display: 'flex',
          flexDirection: 'column',
          marginBottom: '1rem',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}>
          {/* Header */}
          <div style={{
            padding: '1rem',
            borderBottom: `1px solid ${isDarkMode ? '#2A2A2A' : 'rgba(0,0,0,0.1)'}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', letterSpacing: '2px', color: '#E8C547' }}>VERITRUST AI</span>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '1rem' }}>✕</button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                background: msg.role === 'user' ? '#E8C547' : isDarkMode ? '#1A1A1A' : '#F5F0E8',
                color: msg.role === 'user' ? '#000' : isDarkMode ? '#fff' : '#1A1A1A',
                padding: '0.6rem 0.9rem',
                borderRadius: '6px',
                maxWidth: '80%',
                fontFamily: 'DM Sans',
                fontSize: '0.82rem',
                lineHeight: '1.5'
              }}>
                {msg.content}
              </div>
            ))}
            {loading && (
              <div style={{ color: '#888', fontFamily: 'DM Sans', fontSize: '0.8rem' }}>Analyzing...</div>
            )}
          </div>

          {/* Input */}
          <div style={{ padding: '0.75rem', borderTop: `1px solid ${isDarkMode ? '#2A2A2A' : 'rgba(0,0,0,0.1)'}`, display: 'flex', gap: '0.5rem' }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Ask anything..."
              style={{
                flex: 1,
                background: isDarkMode ? '#0A0A0A' : '#F5F0E8',
                border: `1px solid ${isDarkMode ? '#2A2A2A' : 'rgba(0,0,0,0.1)'}`,
                color: isDarkMode ? '#fff' : '#1A1A1A',
                fontFamily: 'DM Sans',
                fontSize: '0.8rem',
                padding: '0.5rem 0.75rem',
                borderRadius: '4px',
                outline: 'none'
              }}
            />
            <button onClick={sendMessage} style={{
              background: '#E8C547',
              border: 'none',
              color: '#000',
              fontFamily: 'DM Sans',
              fontWeight: '700',
              fontSize: '0.75rem',
              padding: '0.5rem 0.9rem',
              cursor: 'pointer',
              borderRadius: '4px'
            }}>→</button>
          </div>
        </div>
      )}

      {/* Floating bubble */}
      <button onClick={() => setOpen(!open)} style={{
        width: '52px',
        height: '52px',
        borderRadius: '50%',
        background: '#E8C547',
        border: 'none',
        cursor: 'pointer',
        fontSize: '1.3rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 20px rgba(232,197,71,0.4)',
        marginLeft: 'auto'
      }}>
        💬
      </button>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Chatbot from './components/Chatbot';
import Home from './pages/WorldFeed';
import CheckNews from './pages/AIScanner';
import About from './pages/Knowledge';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [theme, setTheme] = useState('dark');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Apply theme class to body
  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light');
    } else {
      document.body.classList.remove('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home onNavigateToCheck={() => setActivePage('check')} />;
      case 'check':
        return <CheckNews theme={theme} />;
      case 'about':
        return <About />;
      default:
        return <Home onNavigateToCheck={() => setActivePage('check')} />;
    }
  };

  return (
    <div className="app-container">
      {/* Responsive left Sidebar navbar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        theme={theme}
        toggleTheme={toggleTheme}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Main Content Area */}
      <main className="main-content">
        {renderPage()}
      </main>

      {/* Chatbot Widget */}
      <Chatbot isDarkMode={theme === 'dark'} />
    </div>
  );
}

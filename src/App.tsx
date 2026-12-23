import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import NewsBlogPage from './pages/NewsBlogPage';
import BlogPostPage from './pages/BlogPostPage';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './styles/custom.css';

const logoSrc = '/logo/logo.png';

const BetriebsferienPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  if (!isOpen) return null;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="betriebsferien-title" style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', background: 'rgba(25, 20, 25, 0.58)', backdropFilter: 'blur(4px)' }}>
      <div style={{ position: 'relative', width: 'min(100%, 560px)', maxHeight: '90vh', overflowY: 'auto', padding: '2.25rem 2rem 2rem', borderRadius: '20px', background: '#fff', color: '#30252d', textAlign: 'center', boxShadow: '0 20px 70px rgba(0, 0, 0, 0.22)' }}>
        <button type="button" aria-label="Hinweis schließen" onClick={() => setIsOpen(false)} style={{ position: 'absolute', top: '0.75rem', right: '0.9rem', width: '2rem', height: '2rem', border: 0, borderRadius: '50%', background: '#f4edf1', color: '#30252d', fontSize: '1.25rem', lineHeight: 1, cursor: 'pointer' }}>×</button>
        <img src={logoSrc} alt="La Vida Logo" style={{ display: 'block', width: 'min(230px, 70%)', maxHeight: '110px', objectFit: 'contain', margin: '0 auto 1.25rem', padding: '0.5rem 1rem', borderRadius: '12px', background: '#2b1d22' }} />
        <h2 id="betriebsferien-title" style={{ margin: '0 0 1.25rem', fontSize: 'clamp(1.45rem, 4vw, 2rem)', fontWeight: 700 }}>Betriebsferien</h2>
        <div style={{ fontSize: 'clamp(1rem, 2.5vw, 1.1rem)', lineHeight: 1.65 }}>
          <p style={{ margin: '0 0 0.85rem' }}>Liebe Gäste, am <strong>24. Dezember</strong> bleibt unser Restaurant geschlossen.</p>
          <p style={{ margin: '0 0 0.85rem' }}>Vom <strong>28. Dezember 2026</strong> bis einschließlich <strong>5. Januar 2027</strong> befinden wir uns in den Betriebsferien.</p>
          <p style={{ margin: '0 0 0.85rem' }}>Ab dem <strong>6. Januar 2027</strong> sind wir wieder wie gewohnt für Sie da und freuen uns darauf, Sie bei uns begrüßen zu dürfen.</p>
          <p style={{ margin: 0 }}>Wir wünschen Ihnen und Ihren Liebsten frohe Weihnachten, erholsame Feiertage und einen guten Rutsch ins neue Jahr!</p>
          <p style={{ margin: '1.25rem 0 0', fontWeight: 700 }}>Ihr La Vida Team</p>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => (
  <div className="min-vh-100 d-flex flex-column" style={{ backgroundColor: '#FFF9FB' }}>
    <Navbar logoSrc={logoSrc} />
    <main className="flex-grow-1">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/news-blog" element={<NewsBlogPage />} />
        <Route path="/news-blog/:postId" element={<BlogPostPage />} />
      </Routes>
    </main>
    <BetriebsferienPopup />
  </div>
);

export default App;

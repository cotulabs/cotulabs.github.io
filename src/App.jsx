import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Backdrop from './components/Backdrop';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import NewsPage from './pages/NewsPage';
import PublicationsPage from './pages/PublicationsPage';
import MembersPage from './pages/MembersPage';
import JcrPage from './pages/JcrPage';

const TITLES = {
  '/': 'CoTuLabs - Computational Vision and Text Understanding Labs',
  '/news': 'News - CoTuLabs',
  '/publications': 'Publications - CoTuLabs',
  '/members': 'Members - CoTuLabs',
  '/jcr': 'JCR Impact Factors - CoTuLabs',
};

function AppShell() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    document.body.classList.toggle('is-subpage', !isHome);
    document.title = TITLES[location.pathname] || 'CoTuLabs';
  }, [isHome, location.pathname]);

  return (
    <div className="min-h-screen flex flex-col justify-between overflow-x-hidden relative">
      <Backdrop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/news.html" element={<Navigate to="/news" replace />} />
        <Route path="/publications" element={<PublicationsPage />} />
        <Route path="/publications.html" element={<Navigate to="/publications" replace />} />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/members.html" element={<Navigate to="/members" replace />} />
        <Route path="/jcr" element={<JcrPage />} />
        <Route path="/jcr.html" element={<Navigate to="/jcr" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}

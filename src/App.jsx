import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import AgentPage from './pages/AgentPage';
import HowItWorksPage from './pages/HowItWorksPage';
import AppDemoPage from './pages/AppDemoPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/agent/:id" element={<AgentPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/app-demo" element={<AppDemoPage />} />
      </Routes>
      <Footer />
    </>
  );
}

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import HomePage from './components/pages/HomePage';
import ServicesPage from './components/pages/ServicesPage';
import AboutPage from './components/pages/AboutPage';
// import QuotePage from './components/pages/QuotePage';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [isDark, setIsDark] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home'); // home | services | about | quote

  useEffect(() => {
    const saved = localStorage.getItem('ddial-theme');
    if (saved === 'dark') setIsDark(true);
  }, []);

  useEffect(() => {
    document.body.className = isDark ? 'dark-mode' : 'light-mode';
    localStorage.setItem('ddial-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.12 });
    const els = document.querySelectorAll('.reveal');
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [currentPage]);

  const goToPage = (page) => {
    setCurrentPage(page);
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Navbar isDark={isDark} toggleTheme={() => setIsDark(!isDark)} openSidebar={() => setIsSidebarOpen(true)} goToPage={goToPage} currentPage={currentPage} />
      <Sidebar isOpen={isSidebarOpen} closeSidebar={() => setIsSidebarOpen(false)} isDark={isDark} toggleTheme={() => setIsDark(!isDark)} goToPage={goToPage} />
      <main>
        {currentPage === 'home' && <HomePage goToPage={goToPage} />}
        {currentPage === 'services' && <ServicesPage goToPage={goToPage} />}
        {currentPage === 'about' && <AboutPage goToPage={goToPage} />}
        {currentPage === 'quote' && <QuotePage goToPage={goToPage} />}
      </main>
      <Footer goToPage={goToPage} />
    </div>
  );
}
export default App;
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useNavigationType, useLocation } from 'react-router-dom';
import { useLenisScroll } from './hooks/useLenisScroll';

// Force Home On Back component
function ForceHomeOnBack() {
  const navigate = useNavigate();
  const navType = useNavigationType();
  const location = useLocation();

  useEffect(() => {
    // 'POP' happens when user clicks the browser Back/Forward buttons, or directly loads a page.
    // If they hit the back button and are NOT on the home page, force them to Home.
    if (navType === 'POP' && location.pathname !== '/') {
      navigate('/', { replace: true });
    }
  }, [navType, location, navigate]);

  return null;
}

// Layout
import Navbar from './navigation/Navbar';
import Footer from './layout/Footer';
import PageLayout from './layout/PageLayout';
import CustomCursor from './components/ui/CustomCursor';
import ScrollToTop from './components/ui/ScrollToTop';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import ProjectDetail from './pages/ProjectDetail';

// No mock pages anymore



function App() {
  useLenisScroll();

  return (
    <Router>
      <ForceHomeOnBack />
      <ScrollToTop />
      <div className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-background font-sans">
        <CustomCursor />
        <Navbar />

        <main>
          <PageLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
            </Routes>
          </PageLayout>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;

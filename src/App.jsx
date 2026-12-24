import { useEffect, useRef } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';

import { Header, Footer } from './components/layout';
import { trackPageView } from './config/analytics';
import { endLanding } from './hooks/useLanding';

// Pages
import ChoicePage from './pages/ChoicePage';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ESGServicesPage from './pages/ESGServicesPage';
import NewToESGPage from './pages/NewToESGPage';
import DataKPIsPage from './pages/DataKPIsPage';
import NewsMediaPage from './pages/NewsMediaPage';
import RebalanceReportingPage from './pages/RebalanceReportingPage';
import NotFoundPage from './pages/NotFoundPage';
import ArticlePage from './pages/ArticlePage';
import TaxHomePage from './pages/tax-accounting/TaxHomePage';
import TaxServicesPage from './pages/tax-accounting/TaxServicesPage';
import TaxBusinessPage from './pages/tax-accounting/TaxBusinessPage';
import TaxFreelancersPage from './pages/tax-accounting/TaxFreelancersPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const lastPathname = useRef(pathname);

  useEffect(() => {
    const changedPage = lastPathname.current !== pathname;
    lastPathname.current = pathname;

    // No hash, scroll to top
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }

    // Scroll to the section in the hash. On a link from another page, the new page appears
    // only once the old one has faded out (AnimatePresence mode="wait"), so wait until its
    // <main> has replaced the old page's before looking for the section.
    const oldMain = changedPage ? document.querySelector('main') : null;
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      const main = document.querySelector('main');
      const target = main && main !== oldMain ? document.getElementById(hash.slice(1)) : null;
      // Not until it shows: a section in a panel that opens after load has no box yet. Nor while
      // the new page is still sliding up into place (PageWrapper), or the scroll goes too far by
      // what is left of the slide and the section ends up under the header.
      const transform = main ? getComputedStyle(main).transform : 'none';
      const settled = transform === 'none' || Math.abs(new DOMMatrixReadOnly(transform).m42) < 0.5;
      const element = target && target.getClientRects().length && settled ? target : null;
      if (element || tries >= 30) {
        clearInterval(timer);
        element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
    return () => clearInterval(timer);
  }, [pathname, hash]);

  return null;
}

// A retired page forwards to its replacement, keeping any #section in the link.
// (Hard loads of /sustainable-reporting/ are forwarded by a small page: movedPages in vite.config.js.)
function Forward({ to }) {
  const { hash } = useLocation();
  return <Navigate to={`${to}${hash}`} replace />;
}

function App() {
  const location = useLocation();

  // The first page is on screen: pages from here on make their entrance with framer-motion
  useEffect(() => {
    endLanding();
  }, []);

  // Track page views for SPA navigation
  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  return (
    <HelmetProvider>
      <div className="min-h-screen flex flex-col bg-cream">
        <ScrollToTop />
        <Header />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {/* Choice between the two sections; each page's section comes from its address (src/config/sections.js) */}
            <Route path="/" element={<ChoicePage />} />

            {/* Sustainability */}
            <Route path="/sustainability/" element={<HomePage />} />
            <Route path="/about-us/" element={<AboutPage />} />
            <Route path="/esg-services/" element={<ESGServicesPage />} />
            <Route path="/new-to-esg-reporting/" element={<NewToESGPage />} />
            <Route path="/data-kpis/" element={<DataKPIsPage />} />
            <Route path="/news-media/" element={<NewsMediaPage />} />
            <Route path="/insights/:slug/" element={<ArticlePage />} />
            <Route path="/rebalance-reporting/" element={<RebalanceReportingPage />} />
            {/* The Annual Reporting page was folded into RebalanceReporting */}
            <Route path="/sustainable-reporting/" element={<Forward to="/rebalance-reporting/" />} />

            {/* Tax & Accounting. Data Solutions and About Us are the same pages as in Sustainability. */}
            <Route path="/tax-accounting/" element={<TaxHomePage />} />
            <Route path="/tax-accounting/services/" element={<TaxServicesPage />} />
            <Route path="/tax-accounting/businesses/" element={<TaxBusinessPage />} />
            <Route path="/tax-accounting/freelancers/" element={<TaxFreelancersPage />} />
            <Route path="/tax-accounting/data-solutions/" element={<DataKPIsPage />} />
            <Route path="/tax-accounting/about-us/" element={<AboutPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
        {/* The choice page is only its two panels */}
        {location.pathname !== '/' && <Footer />}
      </div>
    </HelmetProvider>
  );
}

export default App;

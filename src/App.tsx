import { useState, useCallback, useEffect } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { motion } from "framer-motion";

import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import MobileActionBar from "./components/MobileActionBar";
import SocialProofToast from "./components/SocialProofToast";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Appointment from "./pages/Appointment";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function ScrollToTop({ pathname }: { pathname: string }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

function AppShell() {
  const location = useLocation();
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:bg-[var(--gold)] focus:text-[var(--void)] focus:px-4 focus:py-2 font-label tracking-widest text-sm uppercase"
      >
        Aller au contenu principal
      </a>
      <ScrollProgress />
      <Navbar />
      <ScrollToTop pathname={location.pathname} />
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/prestations" element={<Services />} />
          <Route path="/galerie" element={<Gallery />} />
          <Route path="/rendez-vous" element={<Appointment />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
      <Footer />
      <MobileActionBar />
      <SocialProofToast />
    </>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const handleLoaderComplete = useCallback(() => setLoaded(true), []);

  return (
    <HelmetProvider>
      <HashRouter useTransitions={false}>
        {!loaded && <Loader onComplete={handleLoaderComplete} />}
        {loaded && <AppShell />}
      </HashRouter>
    </HelmetProvider>
  );
}

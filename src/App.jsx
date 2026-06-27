import { useState, useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomizeModal from "./components/CustomizeModal";

const AdPopup = lazy(() => import("./components/AdPopup"));

import Home from "./pages/Home";
import MasterFranchise from "./pages/MasterFranchise";
import FranchisePage from "./pages/FranchisePage";
import HistoryPage from "./pages/HistoryPage";
import AboutUsPage from "./pages/AboutUsPage";

function App() {
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const { pathname } = useLocation();

  // Scroll to top on page/route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
       {/* ── Promotional advertisement popup (shows once per session) ─── */}
      {/* <Suspense fallback={null}>
        <AdPopup />
      </Suspense> */} 
      {/* Navbar is shared across all routes */}
      <Navbar openCustomizeModal={() => setIsCustomizeOpen(true)} />

      <Routes>
        {/* ── Home (existing single-page layout) ─────────────────────────── */}
        <Route
          path="/"
          element={
            <Home openCustomizeModal={() => setIsCustomizeOpen(true)} />
          }
        />

        {/* ── Master Franchise form page ─────────────────────────────────── */}
        <Route path="/master-franchise" element={<MasterFranchise />} />

        {/* ── Normal Franchise form page ─────────────────────────────────── */}
        <Route path="/franchise" element={<FranchisePage />} />

        {/* ── History / Our Journey page ─────────────────────────────────── */}
        <Route path="/history" element={<HistoryPage />} />

        {/* ── About Us / Founder story page ───────────────────────────────── */}
        <Route path="/about-us" element={<AboutUsPage />} />
      </Routes>

      {/* Footer and floating button are shared across all routes */}
      <Footer />

      {/* CustomizeModal only needed on home (Customize section lives there) */}
      <CustomizeModal
        isOpen={isCustomizeOpen}
        onClose={() => setIsCustomizeOpen(false)}
      />
    </>
  );
}

export default App;

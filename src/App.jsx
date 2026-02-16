import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar";
import IntroLoader from "./components/IntroLoader";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";

/* ---------- FORCE HOME ON RELOAD ---------- */
function ForceHomeOnReload() {
  const navigate = useNavigate();

  useEffect(() => {
    const navType = performance.getEntriesByType("navigation")[0]?.type;

    // if reload → go home
    if (navType === "reload") {
      navigate("/", { replace: true });
    }
  }, []);

  return null;
}

/* ---------- ROUTES ---------- */
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
}

/* ---------- APP ---------- */
export default function App() {
  const [showIntro, setShowIntro] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("introSeen");

    if (!seen) {
      setShowIntro(true);

      setTimeout(() => {
        sessionStorage.setItem("introSeen", "yes");
        setShowIntro(false);
      }, 4200);
    }

    setChecked(true);
  }, []);

  if (!checked) return null;

  return (
    <BrowserRouter>

      {/* 🔥 FORCE HOME IF RELOAD */}
      <ForceHomeOnReload />

      <AnimatePresence mode="wait">
        {showIntro && <IntroLoader key="intro" />}
      </AnimatePresence>

      {!showIntro && (
        <motion.div
          key="main-site-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ width: "100%", position: "relative" }}
        >
          <Navbar />
          <AnimatedRoutes />
        </motion.div>
      )}
    </BrowserRouter>
  );
}

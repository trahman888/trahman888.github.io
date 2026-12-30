import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import Publication from "./pages/Publication";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";

const VITE_GA_TRACKING_ID = import.meta.env.VITE_GA_TRACKING_ID || 'G-XXXXXXXXXX';

export default function App() {
  useEffect(() => {
    let timeoutId: number | undefined;
    let cancelled = false;
    let initializing = false;
    let hasInteracted = false;

    const initializeAnalytics = () => {
      if (cancelled || initializing) return;
      initializing = true;
      void import("react-ga4")
        .then(({ default: ReactGA }) => {
          if (!cancelled) ReactGA.initialize(VITE_GA_TRACKING_ID);
        })
        .catch((error: unknown) => {
          console.error("Google Analytics failed to initialize:", error);
        });
    };

    const scheduleAnalytics = (delay: number) => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(initializeAnalytics, delay);
    };

    const onPageLoad = () => scheduleAnalytics(hasInteracted ? 1000 : 8000);
    const onInteraction = () => {
      hasInteracted = true;
      window.removeEventListener("pointerdown", onInteraction);
      window.removeEventListener("keydown", onInteraction);
      window.removeEventListener("scroll", onInteraction);
      window.removeEventListener("touchstart", onInteraction);
      scheduleAnalytics(1000);
    };

    if (document.readyState === "complete") onPageLoad();
    else window.addEventListener("load", onPageLoad, { once: true });

    window.addEventListener("pointerdown", onInteraction, { once: true, passive: true });
    window.addEventListener("keydown", onInteraction, { once: true });
    window.addEventListener("scroll", onInteraction, { once: true, passive: true });
    window.addEventListener("touchstart", onInteraction, { once: true, passive: true });

    return () => {
      cancelled = true;
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      window.removeEventListener("load", onPageLoad);
      window.removeEventListener("pointerdown", onInteraction);
      window.removeEventListener("keydown", onInteraction);
      window.removeEventListener("scroll", onInteraction);
      window.removeEventListener("touchstart", onInteraction);
    };
  }, []);
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/publications" element={<Publication />} />
        <Route path="/publications/:publicationId" element={<Publication />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
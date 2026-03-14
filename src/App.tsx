import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import CubeLoader from "@/components/ui/cube-loader";
import { MagneticCursor } from "@/components/ui/magnetic-cursor";
import { useLoading, LoadingProvider } from "@/contexts/LoadingContext";
import Index from "./pages/Index";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const FADE_DURATION = 800;

function AppContent() {
  const { splineReady } = useLoading();
  const [fadingOut, setFadingOut] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    // Also include a fallback 5-second timer in case spline fails to load or notify
    let fallbackTimer: ReturnType<typeof setTimeout>;
    if (splineReady) {
      setFadingOut(true);
    } else {
      fallbackTimer = setTimeout(() => {
        setFadingOut(true);
      }, 5000);
    }
    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [splineReady]);

  useEffect(() => {
    if (fadingOut) {
      const fadeTimer = setTimeout(() => {
        setLoaderDone(true);
      }, FADE_DURATION);
      return () => clearTimeout(fadeTimer);
    }
  }, [fadingOut]);

  return (
    <>
      {!loaderDone && (
        <div
          className="fixed inset-0 z-[9999] transition-opacity"
          style={{
            opacity: fadingOut ? 0 : 1,
            transitionDuration: `${FADE_DURATION}ms`,
            transitionTimingFunction: "ease-out",
          }}
        >
          <CubeLoader />
        </div>
      )}
      <div
        className="transition-all"
        style={{
          opacity: loaderDone ? 1 : 0,
          visibility: loaderDone ? 'visible' : 'hidden',
          pointerEvents: loaderDone ? 'auto' : 'none',
          transitionDuration: `${FADE_DURATION}ms`,
        }}
      >
        <MagneticCursor
          magneticFactor={0.55}
          blendMode="exclusion"
          cursorSize={40}
        >
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </MagneticCursor>
      </div>
    </>
  );
}

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <LoadingProvider>
        <AppContent />
      </LoadingProvider>
    </QueryClientProvider>
  );
};

export default App;

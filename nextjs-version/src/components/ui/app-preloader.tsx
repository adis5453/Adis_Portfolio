"use client";

import { useLoading, LoadingProvider } from "@/contexts/LoadingContext";
import { useState, useEffect } from "react";
import CubeLoader from "@/components/ui/cube-loader";
import { MagneticCursor } from "@/components/ui/magnetic-cursor";

const FADE_DURATION = 800;

function PreloaderContent({ children }: { children: React.ReactNode }) {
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
                    className="fixed inset-0 z-[9999] transition-opacity bg-background"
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
                    cursorSize={20}
                    cursorColor="white"
                >
                    {children}
                </MagneticCursor>
            </div>
        </>
    );
}

export function AppPreloader({ children }: { children: React.ReactNode }) {
    return (
        <LoadingProvider>
            <PreloaderContent>{children}</PreloaderContent>
        </LoadingProvider>
    );
}

"use client";
import React, { useRef, useEffect, FC, ReactNode, useState } from 'react';
import gsap from 'gsap';

interface SpotLightCursorProps {
    children: ReactNode;
    cursorSize?: number;
    cursorColor?: string;
    cursorClassName?: string;
    disableOnTouch?: boolean;
}

export const MagneticCursor: FC<SpotLightCursorProps> = ({
    children,
    cursorSize = 400, // Large spotlight
    cursorColor = 'rgba(255, 255, 255, 0.05)', // Very subtle white glow
    cursorClassName = '',
    disableOnTouch = true,
}) => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const [isTouchDevice, setIsTouchDevice] = useState(false);

    useEffect(() => {
        setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    }, []);

    useEffect(() => {
        if (disableOnTouch && isTouchDevice) return;
        const cursorEl = cursorRef.current;
        if (!cursorEl) return;

        // Start hidden, center it on its anchor
        gsap.set(cursorEl, { xPercent: -50, yPercent: -50, opacity: 0 });

        const xTo = gsap.quickTo(cursorEl, 'x', { duration: 0.3, ease: 'power3' });
        const yTo = gsap.quickTo(cursorEl, 'y', { duration: 0.3, ease: 'power3' });

        let rafId: number | null = null;
        let pending = { x: 0, y: 0, inFooter: false };

        const onMouseMove = (event: PointerEvent) => {
            const footerEl = document.getElementById('footer');
            pending = {
                x: event.clientX,
                y: event.clientY,
                inFooter: !!(footerEl && event.target instanceof Node && footerEl.contains(event.target as Node)),
            };

            if (rafId !== null) return;
            rafId = requestAnimationFrame(() => {
                rafId = null;
                const { x, y, inFooter } = pending;
                if (inFooter) {
                    gsap.to(cursorEl, { opacity: 0, duration: 0.3, overwrite: 'auto' });
                } else {
                    gsap.to(cursorEl, { opacity: 1, duration: 0.3, overwrite: 'auto' });
                }
                xTo(x);
                yTo(y);
            });
        };

        const handleMouseLeave = () => gsap.to(cursorEl, { opacity: 0, duration: 0.3 });
        const handleMouseEnter = () => gsap.to(cursorEl, { opacity: 1, duration: 0.3 });

        window.addEventListener('pointermove', onMouseMove, { passive: true });
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        return () => {
            window.removeEventListener('pointermove', onMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);
            if (rafId !== null) cancelAnimationFrame(rafId);
        };
    }, [disableOnTouch, isTouchDevice]);

    if (disableOnTouch && isTouchDevice) return <>{children}</>;

    const styles: React.CSSProperties = {
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 9999,
        pointerEvents: 'none',
        willChange: 'transform, opacity',
        width: cursorSize,
        height: cursorSize,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${cursorColor} 0%, rgba(0,0,0,0) 70%)`,
    };

    return (
        <>
            <div ref={cursorRef} className={`spotlight-cursor ${cursorClassName}`} style={styles} />
            {children}
        </>
    );
};

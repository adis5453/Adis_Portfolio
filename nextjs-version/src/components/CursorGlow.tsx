import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";
import { useTheme } from "next-themes";

export function CursorGlow() {
  const [visible, setVisible] = useState(false);
  const { resolvedTheme } = useTheme();

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window;
    if (isTouchDevice) return;

    let rafId: number | null = null;
    let pendingX = 0;
    let pendingY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        x.set(pendingX);
        y.set(pendingY);
        if (!visible) setVisible(true);
      });
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [visible, x, y]);

  if (!visible) return null;

  const glowColor =
    resolvedTheme === "dark"
      ? "hsl(var(--primary) / 0.15)"
      : "hsl(0 0% 0% / 0.08)";

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-30"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
        width: 300,
        height: 300,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
        filter: "blur(40px)",
      }}
    />
  );
}

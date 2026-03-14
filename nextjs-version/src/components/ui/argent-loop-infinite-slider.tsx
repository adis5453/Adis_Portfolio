"use client";
import * as React from "react";
import Image from "next/image";
import { PillBase } from "./3d-adaptive-navigation-bar";
import { useRouter } from "next/navigation";

interface ProjectData {
    title: string;
    image: string;
    category: string;
    year: string;
    description: string;
    url?: string;
}

const PROJECT_DATA: ProjectData[] = [
    {
        title: "Arise HRM",
        image: "/project-arise-hd.png",
        category: "Enterprise SPA • arisehrm.in",
        year: "2025",
        description: "Built with React 18, TypeScript, Supabase. Features Multi-factor Auth, RBAC, RLS, GPS-based smart attendance, automated payroll, and an interactive workforce analytics dashboard.",
        url: "https://arisehrm.in",
    },
    {
        title: "Appointify",
        image: "/project-appointify-hd.png",
        category: "SaaS Platform • appointify.in",
        year: "2024",
        description: "React, TS, Vite & shadcn-ui. Full-stack appointment & queue management for 50+ merchants. Flexible DB for time-slots & live queues solving 1000+ daily appointments. Optimized SQL.",
        url: "https://appointify.in",
    },
    {
        title: "Smart RD System",
        image: "/project-smartrd-hd.png",
        category: "FinTech Platform • rdsys.vercel.app",
        year: "2026",
        description: "React, Node, PostgreSQL/Supabase. Custom backend and frontend architecture. Features real-time passbook ledger, automated receipt generation, and secure CRUD operations.",
        url: "https://rdsys.vercel.app",
    },
    {
        title: "Bloopha",
        image: "/project-bloopha-hd.png",
        category: "Next.js Web App • bloopha.com",
        year: "2024",
        description: "High-performance, server-side rendered marketing suite built with Next.js and Tailwind CSS. Features interactive lead capture forms and strict mobile-first design principles.",
        url: "https://bloopha.com",
    },
];

const CONFIG = {
    SCROLL_SPEED: 0.75,
    LERP_FACTOR: 0.05,
    BUFFER_SIZE: 5,
    MAX_VELOCITY: 150,
    SNAP_DURATION: 500,
};

const lerp = (start: number, end: number, factor: number) =>
    start + (end - start) * factor;

const getProjectData = (index: number) => {
    const i =
        ((Math.abs(index) % PROJECT_DATA.length) + PROJECT_DATA.length) %
        PROJECT_DATA.length;
    return PROJECT_DATA[i];
};

const getProjectNumber = (index: number) => {
    return (
        ((Math.abs(index) % PROJECT_DATA.length) + PROJECT_DATA.length) %
        PROJECT_DATA.length +
        1
    )
        .toString()
        .padStart(2, "0");
};

export function Component() {
    const router = useRouter();

    const handleNavigate = (id: string) => {
        const route: Record<string, string> = {
            home: "/",
            about: "/?scrollTo=about",
            projects: "/projects",
            resume: "/resume",
        };
        if (route[id]) {
            router.push(route[id]);
        }
    };

    const [visibleRange, setVisibleRange] = React.useState({
        min: -CONFIG.BUFFER_SIZE,
        max: CONFIG.BUFFER_SIZE,
    });

    const state = React.useRef({
        currentY: 0,
        targetY: 0,
        isDragging: false,
        isSnapping: false,
        snapStart: { time: 0, y: 0, target: 0 },
        lastScrollTime: Date.now(),
        dragStart: { y: 0, scrollY: 0 },
        projectHeight: 0,
        minimapHeight: 250,
    });

    const projectsRef = React.useRef<Map<number, HTMLDivElement>>(new Map());
    const minimapRef = React.useRef<Map<number, HTMLDivElement>>(new Map());
    const infoRef = React.useRef<Map<number, HTMLDivElement>>(new Map());
    const requestRef = React.useRef<number | undefined>(undefined);
    const renderedRange = React.useRef({ min: -CONFIG.BUFFER_SIZE, max: CONFIG.BUFFER_SIZE });

    const updateParallax = (
        img: HTMLImageElement | null,
        scroll: number,
        index: number,
        height: number
    ) => {
        if (!img) return;
        if (!img.dataset.parallaxCurrent) {
            img.dataset.parallaxCurrent = "0";
        }
        let current = parseFloat(img.dataset.parallaxCurrent);
        const target = (-scroll - index * height) * 0.2;
        current = lerp(current, target, 0.1);
        if (Math.abs(current - target) > 0.01) {
            img.style.transform = `translateY(${current}px)`;
            img.dataset.parallaxCurrent = current.toString();
        }
    };

    const updateSnap = () => {
        const s = state.current;
        const progress = Math.min(
            (Date.now() - s.snapStart.time) / CONFIG.SNAP_DURATION,
            1
        );
        const eased = 1 - Math.pow(1 - progress, 3);
        s.targetY = s.snapStart.y + (s.snapStart.target - s.snapStart.y) * eased;
        if (progress >= 1) s.isSnapping = false;
    };

    const snapToProject = () => {
        const s = state.current;
        const current = Math.round(-s.targetY / s.projectHeight);
        const target = -current * s.projectHeight;
        s.isSnapping = true;
        s.snapStart = { time: Date.now(), y: s.targetY, target };
    };

    const updatePositions = () => {
        const s = state.current;
        const minimapY = (s.currentY * s.minimapHeight) / s.projectHeight;

        projectsRef.current.forEach((el, index) => {
            const y = index * s.projectHeight + s.currentY;
            el.style.transform = `translateY(${y}px)`;
            const img = el.querySelector("img");
            if (img) updateParallax(img, s.currentY, index, s.projectHeight);
        });

        minimapRef.current.forEach((el, index) => {
            const y = index * s.minimapHeight + minimapY;
            el.style.transform = `translateY(${y}px)`;
            const img = el.querySelector("img");
            if (img) updateParallax(img, minimapY, index, s.minimapHeight);
        });

        infoRef.current.forEach((el, index) => {
            const y = index * s.minimapHeight + minimapY;
            el.style.transform = `translateY(${y}px)`;
        });
    };

    const animate = () => {
        const s = state.current;
        const now = Date.now();

        if (!s.isSnapping && !s.isDragging && now - s.lastScrollTime > 100) {
            const snapPoint = -Math.round(-s.targetY / s.projectHeight) * s.projectHeight;
            if (Math.abs(s.targetY - snapPoint) > 1) snapToProject();
        }

        if (s.isSnapping) updateSnap();
        if (!s.isDragging) {
            s.currentY += (s.targetY - s.currentY) * CONFIG.LERP_FACTOR;
        }

        updatePositions();
    };

    const animationLoop = () => {
        animate();

        const s = state.current;
        const currentIndex = Math.round(-s.targetY / s.projectHeight);
        const min = currentIndex - CONFIG.BUFFER_SIZE;
        const max = currentIndex + CONFIG.BUFFER_SIZE;

        if (min !== renderedRange.current.min || max !== renderedRange.current.max) {
            renderedRange.current = { min, max };
            setVisibleRange({ min, max });
        }

        requestRef.current = requestAnimationFrame(animationLoop);
    };

    React.useEffect(() => {
        state.current.projectHeight = window.innerHeight;

        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            const s = state.current;
            s.isSnapping = false;
            s.lastScrollTime = Date.now();
            const delta = Math.max(
                Math.min(e.deltaY * CONFIG.SCROLL_SPEED, CONFIG.MAX_VELOCITY),
                -CONFIG.MAX_VELOCITY
            );
            s.targetY -= delta;
        };

        const onTouchStart = (e: TouchEvent) => {
            const s = state.current;
            s.isDragging = true;
            s.isSnapping = false;
            s.dragStart = { y: e.touches[0].clientY, scrollY: s.targetY };
            s.lastScrollTime = Date.now();
        };

        const onTouchMove = (e: TouchEvent) => {
            const s = state.current;
            if (!s.isDragging) return;
            s.targetY = s.dragStart.scrollY + (e.touches[0].clientY - s.dragStart.y) * 1.5;
            s.lastScrollTime = Date.now();
        };

        const onTouchEnd = () => {
            state.current.isDragging = false;
        };

        const onResize = () => {
            state.current.projectHeight = window.innerHeight;
            const container = document.querySelector(".parallax-container") as HTMLElement;
            if (container) container.style.height = `${window.innerHeight}px`;
        };

        window.addEventListener("wheel", onWheel, { passive: false });
        window.addEventListener("touchstart", onTouchStart);
        window.addEventListener("touchmove", onTouchMove);
        window.addEventListener("touchend", onTouchEnd);
        window.addEventListener("resize", onResize);
        onResize();

        requestRef.current = requestAnimationFrame(animationLoop);

        return () => {
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("touchstart", onTouchStart);
            window.removeEventListener("touchmove", onTouchMove);
            window.removeEventListener("touchend", onTouchEnd);
            window.removeEventListener("resize", onResize);
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, []);

    const indices = [];
    for (let i = visibleRange.min; i <= visibleRange.max; i++) {
        indices.push(i);
    }

    return (
        <div className="fixed inset-0 overflow-hidden bg-background text-foreground select-none">
            {/* Global Navigation Bar */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
                <PillBase onNavigate={handleNavigate} defaultActive="projects" />
            </div>

            {/* Main project images */}
            <div className="parallax-container absolute inset-0">
                {indices.map((i) => {
                    const data = getProjectData(i);
                    return (
                        <div
                            key={`project-${i}`}
                            className="absolute inset-0 overflow-hidden"
                            ref={(el) => {
                                if (el) projectsRef.current.set(i, el);
                                else projectsRef.current.delete(i);
                            }}
                        >
                            <Image
                                src={data.image}
                                alt={data.title}
                                fill
                                quality={100}
                                unoptimized
                                className="absolute inset-0 object-cover will-change-transform image-rendering-high-quality"
                            />
                        </div>
                    );
                })}
            </div>

            {/* Sidebar minimap + info */}
            <div className="absolute right-6 top-1/2 -translate-y-1/2 z-10 flex gap-4 items-start">
                <div className="flex flex-col gap-4">
                    {/* Minimap thumbnails */}
                    <div className="relative w-[120px] h-[300px] overflow-hidden rounded-xl border border-white/10 shadow-2xl">
                        {indices.map((i) => {
                            const data = getProjectData(i);
                            return (
                                <div
                                    key={`mini-${i}`}
                                    className="absolute inset-0 overflow-hidden"
                                    ref={(el) => {
                                        if (el) minimapRef.current.set(i, el);
                                        else minimapRef.current.delete(i);
                                    }}
                                >
                                    <Image
                                        src={data.image}
                                        alt={data.title}
                                        fill
                                        quality={100}
                                        unoptimized
                                        className="absolute inset-0 object-cover will-change-transform"
                                    />
                                </div>
                            );
                        })}
                    </div>

                    {/* Info panel */}
                    <div className="relative w-[300px] h-[250px] overflow-hidden rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 shadow-2xl">
                        {indices.map((i) => {
                            const data = getProjectData(i);
                            const num = getProjectNumber(i);
                            return (
                                <div
                                    key={`info-${i}`}
                                    className="absolute inset-0 flex flex-col justify-center p-6"
                                    ref={(el) => {
                                        if (el) infoRef.current.set(i, el);
                                        else infoRef.current.delete(i);
                                    }}
                                >
                                    <div className="flex items-baseline gap-2 mb-2">
                                        <span className="text-sm font-mono text-primary/80">{num}</span>
                                        <span className="text-lg font-bold text-white tracking-tight">{data.title}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs font-medium text-white/60 mb-3">
                                        <span className="bg-white/10 px-2 py-1 rounded-md">{data.category}</span>
                                        <span>·</span>
                                        <span>{data.year}</span>
                                    </div>
                                    <div className="mt-1 flex-grow">
                                        <p className="text-sm text-white/80 leading-relaxed line-clamp-3">{data.description}</p>
                                    </div>
                                    {data.url && (
                                        <div className="mt-4">
                                            <a 
                                                href={data.url} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-xs font-semibold text-primary/90 hover:text-primary transition-colors bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded-full border border-primary/20 pointer-events-auto"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                Visit Live Site
                                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
                                            </a>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}

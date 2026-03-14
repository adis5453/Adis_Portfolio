"use client";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

const getRGBA = (
    cssColor: React.CSSProperties["color"],
    fallback: string = "rgba(180, 180, 180)",
): string => {
    if (typeof window === "undefined") return fallback;
    if (!cssColor) return fallback;

    try {
        if (typeof cssColor === "string" && cssColor.startsWith("var(")) {
            const element = document.createElement("div");
            element.style.color = cssColor;
            document.body.appendChild(element);
            const computedColor = window.getComputedStyle(element).color;
            document.body.removeChild(element);
            return computedColor;
        }
        const el = document.createElement("div");
        el.style.color = cssColor as string;
        document.body.appendChild(el);
        const computed = window.getComputedStyle(el).color;
        document.body.removeChild(el);
        return computed;
    } catch {
        return fallback;
    }
};

const colorWithOpacity = (color: string, opacity: number): string => {
    const match = color.match(/(\d+),\s*(\d+),\s*(\d+)/);
    if (match) {
        return `rgba(${match[1]}, ${match[2]}, ${match[3]}, ${opacity})`;
    }
    return color;
};

interface FlickeringGridProps extends React.HTMLAttributes<HTMLDivElement> {
    squareSize?: number;
    gridGap?: number;
    flickerChance?: number;
    color?: string;
    width?: number;
    height?: number;
    className?: string;
    maxOpacity?: number;
    text?: string;
    textColor?: string;
    fontSize?: number;
    fontWeight?: number | string;
    invertMask?: boolean;
}

const FlickeringGrid: React.FC<FlickeringGridProps> = ({
    squareSize = 3,
    gridGap = 3,
    flickerChance = 0.2,
    color = "#B4B4B4",
    width,
    height,
    className,
    maxOpacity = 0.15,
    text = "",
    fontSize = 140,
    fontWeight = 600,
    invertMask = false,
    ...props
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isInView, setIsInView] = useState(false);
    const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

    const memoizedColor = useMemo(() => {
        return getRGBA(color);
    }, [color]);

    const drawGrid = useCallback(
        (
            ctx: CanvasRenderingContext2D,
            width: number,
            height: number,
            cols: number,
            rows: number,
            squares: Float32Array,
            dpr: number,
            maskData: Uint8ClampedArray | null,
        ) => {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < cols; i++) {
                for (let j = 0; j < rows; j++) {
                    const x = i * (squareSize + gridGap) * dpr;
                    const y = j * (squareSize + gridGap) * dpr;
                    const squareWidth = squareSize * dpr;
                    const squareHeight = squareSize * dpr;

                    let hasText = false;
                    if (maskData) {
                        const index = (Math.floor(y) * width + Math.floor(x)) * 4;
                        if (index >= 0 && index < maskData.length) {
                             hasText = maskData[index] > 0 || maskData[index + 3] > 128;
                        }
                    }

                    // invertMask = true: blank out text-area cells (negative-space cutout)
                    if (invertMask && hasText) continue;

                    const opacity = squares[i * rows + j];
                    const finalOpacity = (!invertMask && hasText) ? Math.min(1, opacity * 3 + 0.4) : opacity;

                    ctx.fillStyle = colorWithOpacity(memoizedColor, finalOpacity);
                    ctx.fillRect(x, y, squareWidth, squareHeight);
                }
            }
        },
        [memoizedColor, squareSize, gridGap, invertMask],
    );

    const setupCanvas = useCallback(
        (canvas: HTMLCanvasElement, width: number, height: number) => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            const cols = Math.ceil(width / (squareSize + gridGap));
            const rows = Math.ceil(height / (squareSize + gridGap));

            const squares = new Float32Array(cols * rows);
            for (let i = 0; i < squares.length; i++) {
                squares[i] = Math.random() * maxOpacity;
            }

            let maskData: Uint8ClampedArray | null = null;
            if (text) {
                const maskCanvas = document.createElement("canvas");
                maskCanvas.width = canvas.width;
                maskCanvas.height = canvas.height;
                const maskCtx = maskCanvas.getContext("2d", { willReadFrequently: true });
                if (maskCtx && maskCanvas.width > 0 && maskCanvas.height > 0) {
                   maskCtx.save();
                   maskCtx.scale(dpr, dpr);
                   maskCtx.fillStyle = "white";
                   maskCtx.font = `${fontWeight} ${fontSize}px "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
                   maskCtx.textAlign = "center";
                   maskCtx.textBaseline = "middle";
                   maskCtx.fillText(text, width / 2, height / 2);
                   maskCtx.restore();
                   maskData = maskCtx.getImageData(0, 0, canvas.width, canvas.height).data;
                }
            }

            return { cols, rows, squares, dpr, maskData };
        },
        [squareSize, gridGap, maxOpacity, text, fontSize, fontWeight],
    );

    const updateSquares = useCallback(
        (squares: Float32Array, deltaTime: number) => {
            for (let i = 0; i < squares.length; i++) {
                if (Math.random() < flickerChance * deltaTime) {
                    squares[i] = Math.random() * maxOpacity;
                }
            }
        },
        [flickerChance, maxOpacity],
    );

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let gridParams: ReturnType<typeof setupCanvas>;

        const updateCanvasSize = () => {
            const newWidth = width || container.clientWidth;
            const newHeight = height || container.clientHeight;
            setCanvasSize({ width: newWidth, height: newHeight });
            gridParams = setupCanvas(canvas, newWidth, newHeight);
        };

        updateCanvasSize();

        let lastTime = 0;
        const animate = (time: number) => {
            if (!isInView) return;

            const deltaTime = (time - lastTime) / 1000;
            lastTime = time;

            updateSquares(gridParams.squares, deltaTime);
            drawGrid(
                ctx,
                canvas.width,
                canvas.height,
                gridParams.cols,
                gridParams.rows,
                gridParams.squares,
                gridParams.dpr,
                gridParams.maskData,
            );
            animationFrameId = requestAnimationFrame(animate);
        };

        const resizeObserver = new ResizeObserver(() => {
            updateCanvasSize();
        });

        resizeObserver.observe(container);

        const intersectionObserver = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            { threshold: 0 },
        );

        intersectionObserver.observe(canvas);

        if (isInView) {
            animationFrameId = requestAnimationFrame(animate);
        }

        return () => {
            cancelAnimationFrame(animationFrameId);
            resizeObserver.disconnect();
            intersectionObserver.disconnect();
        };
    }, [setupCanvas, updateSquares, drawGrid, width, height, isInView]);

    return (
        <div
            ref={containerRef}
            className={cn(`h-full w-full ${className}`)}
            {...props}
        >
            <canvas
                ref={canvasRef}
                className="pointer-events-none"
                style={{
                    width: canvasSize.width,
                    height: canvasSize.height,
                }}
            />
        </div>
    );
};

function useMediaQuery(query: string) {
    const [value, setValue] = useState(false);

    useEffect(() => {
        function checkQuery() {
            const result = window.matchMedia(query);
            setValue(result.matches);
        }

        checkQuery();

        window.addEventListener("resize", checkQuery);
        const mediaQuery = window.matchMedia(query);
        mediaQuery.addEventListener("change", checkQuery);

        return () => {
            window.removeEventListener("resize", checkQuery);
            mediaQuery.removeEventListener("change", checkQuery);
        };
    }, [query]);

    return value;
}

const portfolioConfig = {
    name: "Aditya Singh",
    role: "Full Stack Developer",
    description:
        "Building scalable web applications with React, Node.js & Spring Boot. Crafting products like Arise HRM & Appointify.",
    footerLinks: [
        {
            title: "Products",
            links: [
                { id: 1, title: "Arise HRM", url: "https://arisehrm.in" },
                { id: 2, title: "Appointify", url: "https://appointify.in" },
            ],
        },
        {
            title: "Connect",
            links: [
                { id: 3, title: "GitHub", url: "https://github.com/adis5453" },
                { id: 4, title: "LinkedIn", url: "https://linkedin.com/in/adis5453" },
                { id: 5, title: "Email", url: "mailto:adis545@icloud.com" },
            ],
        },
        {
            title: "Navigation",
            links: [
                { id: 6, title: "Home", url: "/" },
                { id: 7, title: "Phone", url: "tel:+918530051908" },
                { id: 8, title: "Projects", url: "/projects" },
            ],
        },
    ],
};

export const FlickeringFooter = () => {
    const tablet = useMediaQuery("(max-width: 1024px)");

    return (
        <footer id="footer" className="w-full pb-0 relative">
            <div className="max-w-7xl mx-auto w-full px-6 lg:px-8 pt-10">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                    <div className="flex flex-col items-start justify-start gap-y-5 max-w-xs mx-0">
                        <div className="flex items-center gap-2">
                            <span className="text-xl font-semibold text-primary">{portfolioConfig.name}</span>
                        </div>
                        <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground">
                            {portfolioConfig.role}
                        </p>
                        <p className="tracking-tight text-muted-foreground font-medium text-sm">
                            {portfolioConfig.description}
                        </p>
                    </div>

                    <div className="pt-8 md:pt-0 md:w-1/2">
                        <div className="grid grid-cols-2 gap-y-8 gap-x-4 md:flex md:flex-row md:justify-between md:gap-y-0">
                            {portfolioConfig.footerLinks.map((column, columnIndex) => (
                                <ul key={columnIndex} className="flex flex-col gap-y-3">
                                    <li className="mb-2 text-sm font-semibold text-primary">
                                        {column.title}
                                    </li>
                                    {column.links.map((link) => (
                                        <li
                                            key={link.id}
                                            className="group inline-flex cursor-pointer items-center justify-start gap-1 text-[15px]/snug text-muted-foreground"
                                        >
                                            <a
                                                href={link.url}
                                                target={link.url.startsWith("http") ? "_blank" : undefined}
                                                rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
                                                className="hover:text-foreground transition-colors duration-300"
                                            >
                                                {link.title}
                                            </a>
                                            <div className="flex size-4 items-center justify-center border border-border rounded translate-x-0 transform opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100">
                                                <ChevronRight className="h-3 w-3" />
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom line separator */}
                <div className="w-full h-px bg-border/40 mt-16 mb-8" />
                
                <div className="flex flex-col md:flex-row items-center justify-between text-sm text-foreground/50 z-20 gap-4 mb-12">
                    <p>
                        © {new Date().getFullYear()} Aditya Singh. All rights reserved.
                    </p>
                    <nav className="flex gap-4">
                        <a
                            href="https://adis5.netlify.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-foreground transition-colors duration-300"
                        >
                            Crafted by Aditya Singh
                        </a>
                    </nav>
                </div>
            </div>

            {/* Built with ♥ by Aditya Singh — text over flickering grid */}
            <div className="w-full h-16 sm:h-20 relative z-0 flex items-center justify-center">
                <div className="absolute inset-0 mx-4">
                    <FlickeringGrid
                        className="h-full w-full"
                        squareSize={2}
                        gridGap={2}
                        color="#6B7280"
                        maxOpacity={0.35}
                        flickerChance={0.09}
                    />
                </div>
                <p className="relative z-10 text-sm sm:text-base font-semibold tracking-widest text-foreground/60 select-none pointer-events-none">
                    Built with ♥ by Aditya Singh
                </p>
            </div>
        </footer>
    );
};

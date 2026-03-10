"use client";

import { useEffect } from 'react';

type Theme = 'system' | 'light' | 'dark';

export type ShipStickyHeaderProps = {
    items?: string[];
    showFooter?: boolean;
    theme?: Theme;
    animate?: boolean;
    hue?: number;
    startVh?: number;
    spaceVh?: number;
    debug?: boolean;
    taglineHTML?: string;
};

export function WordHeroPage({
    items = ['frontend.', 'backend.', 'databases.', 'APIs.', 'architect.', 'deploy.', 'ship.'],
    showFooter = false,
    theme = 'dark',
    animate = true,
    hue = 220,
    startVh = 50,
    spaceVh = 50,
    debug = false,
    taglineHTML = `building scalable impact.<br />`,
}: ShipStickyHeaderProps) {
    useEffect(() => {
        const root = document.documentElement;
        root.dataset.theme = theme;
        root.dataset.animate = String(animate);
        root.dataset.debug = String(debug);
        root.style.setProperty('--hue', String(hue));
        root.style.setProperty('--start', `${startVh}vh`);
        root.style.setProperty('--space', `${spaceVh}vh`);
    }, [theme, animate, debug, hue, startVh, spaceVh]);

    return (
        <div
            className="word-hero-container w-full relative z-10"
            style={
                {
                    ['--count' as any]: items.length,
                } as React.CSSProperties
            }
        >
            <header className="content fluid">
                <section className="content pt-[20vh] pb-[20vh]">
                    <h1 className="sr-only sm:not-sr-only text-center w-full">
                        <span aria-hidden="true" className="text-3xl md:text-5xl font-bold tracking-tight text-muted-foreground mr-4">You can master </span>
                        <span className="sr-only">You can master everything.</span>
                    </h1>

                    <ul aria-hidden="true" className="word-list">
                        {items.map((word, i) => (
                            <li key={i} style={{ ['--i' as any]: i } as React.CSSProperties} className="text-5xl md:text-7xl font-black tracking-tighter">
                                {word}
                            </li>
                        ))}
                    </ul>
                </section>
            </header>

            <main className="word-hero-main">
                <section>
                    <p
                        className="fluid text-center text-xl md:text-3xl font-medium text-muted-foreground tracking-tight"
                        dangerouslySetInnerHTML={{ __html: taglineHTML }}
                    />
                </section>
            </main>

            <style dangerouslySetInnerHTML={{
                __html: `
        @layer base, stick, demo, debug;

        .word-hero-container {
          --start: 50vh;
          --space: 50vh;
          --hue: 220;
          --accent: hsl(var(--hue) 100% 60%);
          --switch: #fff;
          --font-size-min: 14;
          --font-size-max: 20;
          --font-ratio-min: 1.1;
          --font-ratio-max: 1.33;
          --font-width-min: 375;
          --font-width-max: 1500;
        }
        
        .word-hero-container .fluid {
          --fluid-min: calc(var(--font-size-min) * pow(var(--font-ratio-min), var(--font-level, 0)));
          --fluid-max: calc(var(--font-size-max) * pow(var(--font-ratio-max), var(--font-level, 0)));
          --fluid-preferred: calc((var(--fluid-max) - var(--fluid-min)) / (var(--font-width-max) - var(--font-width-min)));
          --fluid-type: clamp(
            (var(--fluid-min) / 16) * 1rem,
            ((var(--fluid-min) / 16) * 1rem)
              - (((var(--fluid-preferred) * var(--font-width-min)) / 16) * 1rem)
              + (var(--fluid-preferred) * var(--variable-unit, 100vi)),
            (var(--fluid-max) / 16) * 1rem
          );
          font-size: var(--fluid-type);
        }

        .word-hero-container header {
          --font-level: 4;
          --font-size-min: 24;
          position: sticky;
          top: calc((var(--count) - 1) * -1lh);
          line-height: 1.2;
          display: flex;
          align-items: center;
          width: 100%;
          margin-bottom: var(--space);
        }
        
        .word-hero-container header section {
          display: flex; 
          width: 100%;
          align-items: center; 
          justify-content: center;
          flex-direction: column;
          gap: 1rem;
        }

        .word-hero-container .word-list {
          list-style: none; padding: 0; margin: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .word-hero-container li {
          --dimmed: rgba(255, 255, 255, 0.2);
          background: linear-gradient(
              180deg,
              var(--dimmed) 0 calc(var(--start) - 0.5lh),
              var(--accent) calc(var(--start) - 0.55lh) calc(var(--start) + 0.55lh),
              var(--dimmed) calc(var(--start) + 0.5lh)
            );
          background-attachment: fixed;
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
        }

        .word-hero-container main {
          width: 100%; height: 50vh; position: relative; z-index: 2; 
        }

        .word-hero-container main section {
          height: 100%; width: 100%; display: flex; place-items: center; justify-content: center;
        }

        @supports (animation-timeline: view()) {
          html[data-animate='true'] .word-hero-main { view-timeline: --section; }
          html[data-animate='true'] .word-hero-main section p {
            position: fixed; top: 50%; left: 50%; translate: -50% -50%;
            animation: reveal both ease-in-out;
            animation-timeline: --section;
            animation-range: entry 50%;
          }
          @keyframes switch { to { color: var(--switch); } }
          @keyframes reveal { from { opacity: 0; } to { opacity: 1; } }
          @keyframes grow { to { scale: 1; border-radius: 0; } }
        }
      `}} />
        </div>
    );
}

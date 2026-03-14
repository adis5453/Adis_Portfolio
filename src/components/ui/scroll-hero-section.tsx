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
}: ShipStickyHeaderProps) {
    useEffect(() => {
        // We scope Custom Properties to the container itself rather than the root HTML
        const container = document.getElementById('word-hero-wrapper');
        if (container) {
            container.style.setProperty('--hue', String(hue));
            container.style.setProperty('--start', `${startVh}vh`);
            container.style.setProperty('--space', `${spaceVh}vh`);
        }
    }, [hue, startVh, spaceVh]);

    return (
        <div
            id="word-hero-wrapper"
            className="word-hero-container w-full relative z-10"
            data-animate={String(animate)}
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
          margin-bottom: 0;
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
      `}} />
        </div>
    );
}

"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ListItem {
  id: number;
  title: string;
  category: string;
  src: string;
  alt: string;
  color: "blue" | "indigo" | "purple";
}

interface RollingTextItemProps {
  item: ListItem;
}

const colorClassMap: Record<ListItem["color"], string> = {
  blue: "text-blue-500",
  indigo: "text-indigo-500",
  purple: "text-purple-500",
};

function RollingTextItem({ item }: RollingTextItemProps) {
  const [isActive, setIsActive] = useState(false);

  return (
    <div
      className="group relative w-full cursor-pointer border-b border-border py-6"
      onClick={() => setIsActive((prev) => !prev)}
    >
      <div className="relative overflow-hidden h-[48px] sm:h-[60px] md:h-20">
        <div
          className={cn(
            "transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-1/2",
            isActive && "-translate-y-1/2"
          )}
        >
          {/* State 1: Normal */}
          <div className="h-[48px] sm:h-[60px] md:h-20 flex items-center">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-foreground uppercase tracking-tighter">
              {item.title}
            </h2>
          </div>

          {/* State 2: Active / Hover (Italic + Color) */}
          <div className="h-[48px] sm:h-[60px] md:h-20 flex items-center">
            <h2
              className={cn(
                "text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter italic",
                colorClassMap[item.color]
              )}
            >
              {item.title}
            </h2>
          </div>
        </div>
      </div>

      {/* Category label — always visible on mobile when active, hidden when inactive */}
      <span
        className={cn(
          "absolute top-1/2 -translate-y-1/2 right-0 text-xs font-bold uppercase tracking-widest text-muted-foreground transition-opacity duration-300",
          "group-hover:opacity-0",
          isActive ? "opacity-0" : "opacity-100",
          "hidden md:block"
        )}
      >
        {item.category}
      </span>

      {/* Category label for mobile — shows when NOT active */}
      <span
        className={cn(
          "absolute top-1/2 -translate-y-1/2 right-0 text-xs font-bold uppercase tracking-widest transition-opacity duration-300 md:hidden",
          colorClassMap[item.color],
          isActive ? "opacity-100" : "opacity-0"
        )}
      >
        {item.category}
      </span>

      {/* Hover image — desktop only */}
      <div
        className={cn(
          "pointer-events-none absolute right-0 top-1/2 z-20 h-32 w-48 -translate-y-1/2 overflow-hidden rounded-lg shadow-2xl",
          "transition-all duration-500 ease-out",
          "opacity-0 scale-95 rotate-3 translate-x-4",
          "group-hover:opacity-100 group-hover:scale-100 group-hover:rotate-0 group-hover:translate-x-0",
          "hidden md:block"
        )}
      >
        <div className="relative h-full w-full">
          {item.src.length > 0 && (
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="w-full h-full object-cover grayscale transition-all duration-500 ease-out group-hover:grayscale-0 bg-neutral-900"
            />
          )}
          <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
        </div>
      </div>
    </div>
  );
}

function RollingTextList() {
  const items: ListItem[] = [
    {
      id: 1,
      title: "Discover",
      category: "Research",
      src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&auto=format&fit=crop&q=60",
      alt: "Team discovering insights",
      color: "blue",
    },
    {
      id: 2,
      title: "Design",
      category: "Experience",
      src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&auto=format&fit=crop&q=60",
      alt: "Design collaboration",
      color: "indigo",
    },
    {
      id: 3,
      title: "Develop",
      category: "Engineering",
      src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&auto=format&fit=crop&q=60",
      alt: "Developers coding",
      color: "purple",
    },
    {
      id: 4,
      title: "Deploy",
      category: "Launch",
      src: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=400&auto=format&fit=crop&q=60",
      alt: "Product launch",
      color: "blue",
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center px-4 py-12">
      <h3 className="mb-8 text-sm font-bold uppercase tracking-widest text-muted-foreground w-full text-left">
        Process
      </h3>
      <div className="w-full flex flex-col">
        {items.map((item) => (
          <RollingTextItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export { RollingTextList };

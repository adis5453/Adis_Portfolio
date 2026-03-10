import { cn } from "@/lib/utils";

interface ListItem {
  id: number;
  title: string;
  category: string;
  src: string;
  alt: string;
}

interface RollingTextItemProps {
  item: ListItem;
}

function RollingTextItem({ item }: RollingTextItemProps) {
  return (
    <div className="group relative flex items-center justify-between border-b border-border py-8 md:py-10 cursor-pointer overflow-hidden">
      {/* Rolling text */}
      <div className="relative overflow-hidden">
        {/* Height must match the actual rendered font size so text isn't clipped */}
        <div className="flex flex-col h-[2.7rem] md:h-[4.5rem] lg:h-[5.4rem] overflow-hidden">
          {/* State 1: Normal */}
          <span className="block text-4xl md:text-6xl lg:text-7xl font-black leading-none text-foreground transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
            {item.title}
          </span>

          {/* State 2: Hover (Italic + Color) */}
          <span className="block text-4xl md:text-6xl lg:text-7xl font-black leading-none italic text-primary transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
            {item.title}
          </span>
        </div>
      </div>

      {/* Category Label */}
      <span className="text-xs md:text-sm font-mono tracking-widest uppercase text-muted-foreground">
        {item.category}
      </span>

      {/* Image Reveal Effect */}
      <div className="pointer-events-none absolute right-24 top-1/2 -translate-y-1/2 z-10 w-32 h-24 md:w-48 md:h-36 overflow-hidden rounded-lg opacity-0 scale-90 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-100">
        <div className="relative w-full h-full">
          <img
            src={item.src}
            alt={item.alt}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-background/20 mix-blend-overlay" />
        </div>
      </div>
    </div>
  );
}

interface RollingTextListProps {
  title?: string;
  items?: ListItem[];
}

function RollingTextList({ title = "My Process", items: customItems }: RollingTextListProps) {
  const defaultItems: ListItem[] = [
    {
      id: 1,
      title: "Discover",
      category: "Research",
      src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&auto=format&fit=crop&q=60",
      alt: "Team discovering insights",
    },
    {
      id: 2,
      title: "Design",
      category: "UI / UX",
      src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&auto=format&fit=crop&q=60",
      alt: "Design collaboration",
    },
    {
      id: 3,
      title: "Develop",
      category: "Engineering",
      src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&auto=format&fit=crop&q=60",
      alt: "Developers coding",
    },
    {
      id: 4,
      title: "Deploy",
      category: "Launch",
      src: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=400&auto=format&fit=crop&q=60",
      alt: "Product launch",
    },
  ];

  const items = customItems || defaultItems;

  return (
    <div className="w-full max-w-5xl mx-auto">
      <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-8">
        {title}
      </p>
      <div className="border-t border-border">
        {items.map((item) => (
          <RollingTextItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export { RollingTextList };

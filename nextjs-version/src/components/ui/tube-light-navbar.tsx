"use client";
import React, { useEffect, useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

interface NavBarProps {
  items: NavItem[]
  className?: string
}

export function NavBar({ items, className }: NavBarProps) {
  const [activeTab, setActiveTab] = useState(items[0].name)
  const [expanded, setExpanded] = useState(false)
  const collapseTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleMouseEnter = () => {
    if (collapseTimeout.current) clearTimeout(collapseTimeout.current)
    setExpanded(true)
  }

  const handleMouseLeave = () => {
    collapseTimeout.current = setTimeout(() => setExpanded(false), 500)
  }

  useEffect(() => {
    return () => {
      if (collapseTimeout.current) clearTimeout(collapseTimeout.current)
    }
  }, [])

  const activeItem = items.find((i) => i.name === activeTab)
  const ActiveIcon = activeItem?.icon

  return (
    <div
      className={cn(
        "fixed top-0 left-1/2 -translate-x-1/2 z-50 pt-6",
        className
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        layout
        className="flex items-center bg-background/5 border border-border/40 backdrop-blur-lg py-1 px-1 rounded-full shadow-lg overflow-hidden"
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <AnimatePresence mode="wait">
          {!expanded ? (
            /* Collapsed: show only active tab icon */
            <motion.div
              key="collapsed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative flex items-center justify-center px-4 py-2 cursor-pointer"
              onClick={() => setExpanded(true)}
            >
              {ActiveIcon && <ActiveIcon size={18} strokeWidth={2.5} className="text-primary" />}
              {/* Glow on collapsed */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-full blur-[3px]" />
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary/50 rounded-full blur-[6px]" />
            </motion.div>
          ) : (
            /* Expanded: show all items */
            <motion.div
              key="expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-1"
            >
              {items.map((item) => {
                const Icon = item.icon
                const isActive = activeTab === item.name

                return (
                  <a
                    key={item.name}
                    href={item.url}
                    onClick={() => {
                      setActiveTab(item.name)
                      setExpanded(false)
                    }}
                    className={cn(
                      "relative cursor-pointer text-sm font-semibold px-5 py-2 rounded-full transition-colors whitespace-nowrap",
                      "text-foreground/80 hover:text-primary",
                      isActive && "bg-muted text-primary"
                    )}
                  >
                    <span className="hidden md:inline">{item.name}</span>
                    <span className="md:hidden">
                      <Icon size={18} strokeWidth={2.5} />
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="tube-light"
                        className="absolute inset-0 w-full bg-primary/5 rounded-full -z-10"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      >
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-full blur-[3px]" />
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary/50 rounded-full blur-[6px]" />
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-16 h-2 bg-primary/20 rounded-full blur-[10px]" />
                      </motion.div>
                    )}
                  </a>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}


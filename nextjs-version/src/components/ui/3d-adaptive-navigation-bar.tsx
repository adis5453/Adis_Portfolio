"use client";
import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface NavItem {
  label: string
  id: string
}

interface PillBaseProps {
  items?: NavItem[]
  onNavigate?: (id: string) => void
  defaultActive?: string
}

export const PillBase: React.FC<PillBaseProps> = ({
  items = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Projects', id: 'projects' },
    { label: 'Resume', id: 'resume' },
  ],
  onNavigate,
  defaultActive,
}) => {
  const [activeSection, setActiveSection] = useState(defaultActive || items[0]?.id || 'home')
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

  const handleSectionClick = (sectionId: string) => {
    setActiveSection(sectionId)
    onNavigate?.(sectionId)
    setExpanded(false)
  }

  const activeItem = items.find((i) => i.id === activeSection)

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        layout
        className="relative rounded-full backdrop-blur-xl border border-foreground/10 overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, hsl(var(--muted) / 0.4) 0%, hsl(var(--background) / 0.6) 100%)',
          boxShadow: `
            0 1px 0 0 hsl(var(--border) / 0.6),
            0 -1px 0 0 hsl(var(--border) / 0.3),
            0 4px 12px -2px hsl(var(--background) / 0.8),
            0 8px 24px -4px hsl(var(--background) / 0.6),
            inset 0 1px 1px hsl(var(--foreground) / 0.06),
            inset 0 -1px 2px hsl(var(--background) / 0.4)
          `,
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
      >
        <div
          className="absolute inset-x-0 top-0 h-px rounded-full"
          style={{
            background: 'linear-gradient(90deg, transparent 10%, hsl(var(--foreground) / 0.15) 50%, transparent 90%)',
          }}
        />

        <div className="relative z-10 flex items-center px-1.5 py-1">
          <AnimatePresence mode="wait">
            {!expanded ? (
              <motion.button
                key="collapsed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                onClick={() => setExpanded(true)}
                className="relative px-5 py-1.5 text-sm font-semibold text-foreground rounded-full whitespace-nowrap cursor-pointer"
              >
                {activeItem?.label || 'Home'}
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-full blur-[3px]" />
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary/50 rounded-full blur-[6px]" />
              </motion.button>
            ) : (
              <motion.div
                key="expanded"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-0.5"
              >
                {items.map((item) => {
                  const isActive = item.id === activeSection
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSectionClick(item.id)}
                      className={`
                        relative px-3 md:px-5 py-1.5 text-xs md:text-sm rounded-full border-none outline-none whitespace-nowrap
                        transition-colors duration-200 cursor-pointer
                        ${isActive
                          ? 'font-semibold text-foreground'
                          : 'font-medium text-muted-foreground hover:text-foreground'
                        }
                      `}
                    >
                      {item.label}
                      {isActive && (
                        <motion.div
                          layoutId="pill-active"
                          className="absolute inset-0 rounded-full -z-10"
                          style={{ background: 'hsl(var(--foreground) / 0.08)' }}
                          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        >
                          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-full blur-[3px]" />
                          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary/50 rounded-full blur-[6px]" />
                        </motion.div>
                      )}
                    </button>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}


'use client'

import React from 'react'
import { motion, useInView, useMotionValue, useTransform, useSpring, AnimatePresence, type Variants } from 'framer-motion'
import { cn } from '@/lib/utils'

interface MasonryGridProps<T> {
  items: T[]
  renderItem: (item: T, index: number) => React.ReactNode
  className?: string
  columnClassName?: string
  gap?: string
  columnCount?: number
  staggerDelay?: number
}

const GridItem = ({ children }: { children: React.ReactNode }) => {
  const ref = React.useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 })
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const { left, top, width, height } = ref.current.getBoundingClientRect()
    x.set((e.clientX - left) / width - 0.5)
    y.set((e.clientY - top) / height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
      className="relative"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileTap={{ scale: 0.97 }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

const MasonryGrid = <T extends { id: string }>({
  items,
  renderItem,
  className,
  columnClassName,
  gap = '1rem',
  columnCount = 3,
  staggerDelay = 0.04,
}: MasonryGridProps<T>) => {
  const containerRef = React.useRef(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.1 })

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: staggerDelay },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.45,
        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
      },
    },
  }

  // Distribute items into columns for true masonry
  const columns = React.useMemo(() => {
    const cols: T[][] = Array.from({ length: columnCount }, () => [])
    items.forEach((item, i) => {
      cols[i % columnCount].push(item)
    })
    return cols
  }, [items, columnCount])

  // If no items, don't render
  if (items.length === 0) return null

  return (
    <motion.div
      ref={containerRef}
      className={cn('w-full', className)}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      {/* Flexible columns layout: use CSS flex row with column-direction blocks */}
      <div className="flex" style={{ gap, justifyContent: 'center' }}>
        {columns.map((col, colIdx) => (
          <div key={colIdx} className={cn('flex-1 min-w-0 flex flex-col', columnClassName)} style={{ gap }}>
            <AnimatePresence mode="popLayout">
              {col.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    damping: 22,
                  }}
                  variants={itemVariants}
                >
                  <GridItem>{renderItem(item, items.indexOf(item))}</GridItem>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default MasonryGrid

'use client'

import { cn } from '@/lib/utils'

interface BorderBeamProps {
  lightColor?: string
  duration?: number
  borderWidth?: number
  className?: string
}

export function BorderBeam({
  lightColor = 'rgba(212, 163, 115, 0.6)',
  duration = 8,
  borderWidth = 1.5,
  className,
}: BorderBeamProps) {
  return (
    <>
      <style>{`
        @keyframes border-beam-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
      <div
        className={cn('pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden', className)}
        style={{ zIndex: 1 }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `conic-gradient(from 0deg, transparent, ${lightColor}, transparent 60%)`,
            animation: `border-beam-spin ${duration}s linear infinite`,
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            maskComposite: 'exclude',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            padding: borderWidth,
          }}
        />
      </div>
    </>
  )
}

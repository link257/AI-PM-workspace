'use client'

import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { useMediaQuery } from '@/hooks/useMediaQuery'

const items = [
  { href: '/agent', label: 'Agent', icon: '◈' },
  { href: '/docs', label: '文档', icon: '◫' },
  { href: '/memos', label: '速记', icon: '⚡' },
  { href: '/prompts', label: 'Prompt', icon: '⌥' },
  { href: '/design', label: '设计资源', icon: '◇' },
]

export default function NavBar() {
  const router = useRouter()
  const pathname = usePathname()
  const isMobile = useMediaQuery('(max-width: 768px)')

  if (isMobile) {
    return (
      <nav
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: 'var(--mobile-nav-height)',
          background: 'var(--sidebar)',
          borderTop: '0.5px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          zIndex: 100,
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        {items.map(item => {
          const active = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '3px',
                padding: '6px 16px',
                color: active ? 'var(--accent)' : 'var(--text3)',
                textDecoration: 'none',
                fontSize: '10px',
                minWidth: '56px',
              }}
            >
              <span style={{ fontSize: '20px' }}>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    )
  }

  return (
    <TooltipProvider>
      <nav
        className={cn(
          'w-[52px] flex-shrink-0 h-screen',
          'bg-white/70 backdrop-blur-xl',
          'border-r border-gray-200/40',
          'flex flex-col items-center'
        )}
      >
        {/* Logo — 任意门返回导航页 */}
        <div className="mt-4 mb-6">
          <Tooltip>
            <TooltipTrigger
              render={<Link href="/navigation" />}
              className="block"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: -8 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300, damping: 12 }}
                className="size-5 rounded-[4px] bg-amber-500 shadow-[0_2px_8px_rgb(0,0,0,0.06)]"
              />
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={12}>
              返回灵感起点
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Nav items */}
        {items.map((item) => {
          const active = pathname.startsWith(item.href)
          return (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              title={item.label}
              className={cn(
                'w-11 h-11 flex items-center justify-center rounded-xl border-none cursor-pointer transition-all duration-200',
                'text-lg',
                active
                  ? 'bg-amber-50/80 text-amber-600'
                  : 'text-gray-400 hover:bg-gray-100/60 hover:text-gray-700'
              )}
            >
              {item.icon}
            </button>
          )
        })}

        {/* 底部用户标志 */}
        <div className="mt-auto mb-4">
          <div className="size-8 rounded-full bg-gray-200/50 flex items-center justify-center shadow-sm">
            <span className="text-xs font-medium text-gray-500 select-none">
              N
            </span>
          </div>
        </div>
      </nav>
    </TooltipProvider>
  )
}

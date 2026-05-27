'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Bot, FileText, Zap, Puzzle, Palette } from 'lucide-react'

const tabs = [
  { href: '/agent', label: 'Agent', icon: Bot },
  { href: '/docs', label: '文档', icon: FileText },
  { href: '/memos', label: '速记', icon: Zap },
  { href: '/prompts', label: 'Prompt', icon: Puzzle },
  { href: '/design', label: '设计资源', icon: Palette },
]

export default function NavRail() {
  const pathname = usePathname()
  const router = useRouter()

  return (
    <div
      style={{
        width: 60,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        background: 'var(--bg)',
        borderRight: '0.5px solid var(--border)',
        paddingTop: 16,
        gap: 6,
      }}
    >
      {tabs.map((tab) => {
        const active = pathname.startsWith(tab.href)
        const Icon = tab.icon
        return (
          <button
            key={tab.href}
            onClick={() => router.push(tab.href)}
            title={tab.label}
            style={{
              width: 44,
              height: 44,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
              borderRadius: 10,
              border: 'none',
              background: active ? 'var(--surface)' : 'transparent',
              color: active ? 'var(--accent)' : 'var(--text3)',
              cursor: 'pointer',
              fontSize: 10,
              transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => {
              if (!active) e.currentTarget.style.background = 'var(--surface2)'
            }}
            onMouseLeave={(e) => {
              if (!active) e.currentTarget.style.background = 'transparent'
            }}
          >
            <Icon size={20} />
            <span>{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}

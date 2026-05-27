'use client'

import { RESOURCE_SOURCES } from '@/lib/constants'

const quickLinks = [
  { source: '21st', ...RESOURCE_SOURCES['21st'] },
  { source: 'bento', ...RESOURCE_SOURCES['bento'] },
  { source: 'v0', ...RESOURCE_SOURCES['v0'] },
]

export default function QuickLinks() {
  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
      {quickLinks.map(link => (
        <div
          key={link.source}
          onClick={() => window.open(link.siteUrl, '_blank')}
          style={{
            flex: 1,
            background: 'var(--surface)',
            border: '0.5px solid var(--border)',
            borderRadius: 'var(--r)',
            padding: '14px 16px',
            cursor: 'pointer',
            transition: 'border-color .15s',
            position: 'relative',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = link.color }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 4,
              height: 28,
              borderRadius: 2,
              background: link.color,
              flexShrink: 0,
            }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>
                {link.label}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>
                {link.description}
              </div>
            </div>
            <span style={{ fontSize: 16, color: 'var(--text3)' }}>↗</span>
          </div>
        </div>
      ))}
    </div>
  )
}

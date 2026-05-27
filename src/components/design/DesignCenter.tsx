'use client'

import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Plus, ExternalLink } from 'lucide-react'
import { useDesignStore } from '@/store/designStore'
import { ResourceSource, ResourceCategory } from '@/lib/types'
import { RESOURCE_SOURCES, RESOURCE_CATEGORIES } from '@/lib/constants'
import AddResourceModal from './AddResourceModal'
import ResourceCard from './ResourceCard'
import { useMediaQuery } from '@/hooks/useMediaQuery'

const FEATURED_DECK = [
  {
    title: '21st.dev',
    description: 'React 组件市场，直接从社区取代码到项目',
    source: '21st' as const,
    siteUrl: 'https://21st.dev',
  },
  {
    title: 'Bento Grids',
    description: 'Dashboard / 落地页布局灵感，开箱即用',
    source: 'bento' as const,
    siteUrl: 'https://bentogrids.com',
  },
  {
    title: 'v0.dev',
    description: '用自然语言描述 UI，直接生成 React 组件',
    source: 'v0' as const,
    siteUrl: 'https://v0.dev',
  },
]

const CATEGORY_TABS = [
  { key: 'all' as const, label: '全部' },
  { key: 'component' as const, label: '组件' },
  { key: 'layout' as const, label: '布局' },
  { key: 'template' as const, label: '模板' },
]

const SOURCE_OPTIONS: { key: ResourceSource | 'all'; label: string }[] = [
  { key: 'all', label: '全部来源' },
  { key: '21st', label: '21st.dev' },
  { key: 'v0', label: 'v0.dev' },
  { key: 'bento', label: 'Bento Grids' },
  { key: 'other', label: '其他' },
]

export default function DesignCenter() {
  const {
    resources, filterSource, filterCategory, searchQuery, loading,
    fetchResources, addResource, deleteResource,
    setFilterSource, setFilterCategory, setSearchQuery,
  } = useDesignStore()

  const [modalOpen, setModalOpen] = useState(false)
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const isMobile = useMediaQuery('(max-width: 768px)')

  useEffect(() => { fetchResources() }, [fetchResources])

  // Auto-cycle featured deck
  useEffect(() => {
    const timer = setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % FEATURED_DECK.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  const filtered = resources.filter((r) => {
    if (filterSource !== 'all' && r.source !== filterSource) return false
    if (filterCategory !== 'all' && r.category !== filterCategory) return false
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      if (!r.title.toLowerCase().includes(q) && !r.note.toLowerCase().includes(q)) return false
    }
    return true
  })

  const current = FEATURED_DECK[featuredIndex]

  return (
    <div style={{ background: '#FAF8F5', minHeight: '100vh', padding: '28px 32px' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-neutral-800">设计资源中心</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-1.5 bg-neutral-900 text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-neutral-800 transition-all"
        >
          <Plus size={15} /> 添加资源
        </button>
      </div>

      {/* ═══ CardStack Hero ═══ */}
      <div className="mb-8">
        <div className="text-[11px] text-neutral-400 font-medium uppercase tracking-wider mb-3">精选布局与工具</div>
        {isMobile ? (
          <div className="design-featured-deck" style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
            {FEATURED_DECK.map((item) => (
              <a key={item.title} href={item.siteUrl} target="_blank" rel="noopener noreferrer"
                className="block bg-white border border-neutral-200/80 rounded-2xl p-5 shadow-sm shrink-0"
                style={{ minWidth: 260, height: 160 }}
              >
                <h3 className="text-neutral-800 font-sans font-medium text-base">{item.title}</h3>
                <p className="text-neutral-400 text-xs mt-1">{item.description}</p>
                <span className="inline-flex items-center gap-1 text-xs text-neutral-500 mt-2">
                  <ExternalLink size={12} /> 探索
                </span>
              </a>
            ))}
          </div>
        ) : (
        <div className="relative" style={{ height: 200 }}>
          <AnimatePresence mode="wait">
            <motion.a
              key={current.source}
              href={current.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="block bg-white border border-neutral-200/80 rounded-2xl p-6 shadow-sm"
              style={{ height: 200 }}
            >
              <div className="flex items-center justify-between h-full">
                <div className="max-w-[70%]">
                  <h3 className="text-neutral-800 font-sans font-medium text-lg">{current.title}</h3>
                  <p className="text-neutral-400 text-xs mt-1">{current.description}</p>
                  <span className="inline-flex items-center gap-1 text-xs text-neutral-500 mt-3 hover:text-neutral-900 transition-colors">
                    <ExternalLink size={12} /> 探索
                  </span>
                </div>
                {/* 3D Layered Logo Stack */}
                <motion.div
                  className="relative w-40 h-32 flex items-center justify-center cursor-pointer select-none shrink-0"
                  initial="initial"
                  whileHover="hover"
                >
                  {/* 1. v0.dev (green) */}
                  <motion.div
                    variants={{
                      initial: { x: 0, y: 0, rotate: -6, scale: 0.95 },
                      hover: { x: -28, y: -12, rotate: -12, scale: 1.02 },
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="absolute w-24 h-24 rounded-2xl border border-emerald-100 bg-white shadow-[0_8px_24px_rgba(16,185,129,0.08)] flex flex-col justify-between p-3 z-10"
                  >
                    <div className="w-5 h-5 rounded-lg bg-emerald-500 flex items-center justify-center text-white text-[10px] font-black">v0</div>
                    <div className="text-[10px] font-medium text-neutral-400 font-mono tracking-tighter">v0.dev</div>
                  </motion.div>

                  {/* 2. Bento Grids (blue) */}
                  <motion.div
                    variants={{
                      initial: { x: -8, y: 8, rotate: 2, scale: 0.98 },
                      hover: { x: 0, y: -4, rotate: 0, scale: 1.05 },
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                    className="absolute w-24 h-24 rounded-2xl border border-blue-100 bg-white shadow-[0_12px_32px_rgba(59,130,246,0.12)] flex flex-col justify-between p-3 z-20"
                  >
                    <div className="w-5 h-5 rounded-lg bg-blue-500 flex flex-wrap p-0.5 gap-0.5 items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-white rounded-sm"></div>
                      <div className="w-2 h-1.5 bg-white rounded-sm"></div>
                      <div className="w-3.5 h-1.5 bg-white rounded-sm"></div>
                    </div>
                    <div className="text-[10px] font-medium text-neutral-500 font-sans tracking-tight">Bento</div>
                  </motion.div>

                  {/* 3. 21st.dev (purple) */}
                  <motion.div
                    variants={{
                      initial: { x: 12, y: 16, rotate: 8, scale: 0.95 },
                      hover: { x: 28, y: 10, rotate: 12, scale: 1.02 },
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="absolute w-24 h-24 rounded-2xl border border-purple-100 bg-white shadow-[0_16px_36px_rgba(147,51,234,0.1)] flex flex-col justify-between p-3 z-30"
                  >
                    <div className="w-5 h-5 rounded-lg bg-purple-600 flex items-center justify-center text-white text-[10px] font-bold">21</div>
                    <div className="text-[10px] font-medium text-neutral-400 font-mono tracking-tighter">21st.dev</div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.a>
          </AnimatePresence>

          {/* Dot indicators */}
          <div className="flex items-center gap-2 mt-3">
            {FEATURED_DECK.map((_, i) => (
              <button
                key={i}
                onClick={() => setFeaturedIndex(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === featuredIndex ? 20 : 6,
                  height: 6,
                  background: i === featuredIndex ? '#171717' : '#e5e5e5',
                }}
              />
            ))}
          </div>
        </div>
        )}
      </div>

      {/* ═══ Unified Filter Bar ═══ */}
      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        {/* Left: Category tabs */}
        <div className="flex items-center gap-1">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilterCategory(tab.key)}
              className={
                filterCategory === tab.key
                  ? 'bg-neutral-900 text-white font-medium px-3 py-1.5 rounded-xl text-xs transition-all'
                  : 'text-neutral-500 bg-transparent hover:bg-neutral-100 px-3 py-1.5 rounded-xl text-xs transition-all'
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right: source dropdown + search */}
        <div className="flex items-center gap-3">
          <select
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value as ResourceSource | 'all')}
            className="text-xs py-1.5 px-3 border border-neutral-200 rounded-xl bg-white/80 text-neutral-600 outline-none focus:border-neutral-400 transition-colors"
          >
            {SOURCE_OPTIONS.map((opt) => (
              <option key={opt.key} value={opt.key}>{opt.label}</option>
            ))}
          </select>
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索…"
              className="w-44 text-xs py-1.5 pl-8 pr-3 border border-neutral-200 rounded-xl bg-white/80 text-neutral-700 outline-none focus:border-neutral-400 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* ═══ Resource Grid ═══ */}
      {filtered.length === 0 && !loading ? (
        <div className="text-center py-16 text-neutral-400">
          <div className="text-sm mb-2">还没有收藏的资源</div>
          <div className="text-xs">从 21st.dev、Bento Grids、v0.dev 发现喜欢的 UI，添加到这里</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 px-1 design-resource-grid">
          {filtered.map((r) => (
            <ResourceCard key={r.id} resource={r} onDelete={deleteResource} />
          ))}
        </div>
      )}

      {/* ═══ Add Resource Modal ═══ */}
      <AddResourceModal open={modalOpen} onClose={() => setModalOpen(false)} onAdd={addResource} isMobile={isMobile} />
    </div>
  )
}

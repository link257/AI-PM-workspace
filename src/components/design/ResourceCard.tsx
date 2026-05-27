'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X, Copy, Check } from 'lucide-react'
import { toast } from 'sonner'
import type { DesignResource } from '@/lib/types'
import { RESOURCE_SOURCES, RESOURCE_CATEGORIES } from '@/lib/constants'
import { BorderBeam } from '@/components/ui/border-beam'

interface Props {
  resource: DesignResource
  onDelete: (id: string) => void
}

export default function ResourceCard({ resource, onDelete }: Props) {
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const srcInfo = RESOURCE_SOURCES[resource.source] || RESOURCE_SOURCES.other
  const catLabel = RESOURCE_CATEGORIES[resource.category] || resource.category

  const handleCopy = async () => {
    const text = resource.url
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const platform = srcInfo.label as UIResourceItem['platform']
  const category = resource.category as UIResourceItem['category']

  return (
    <>
      {/* Collapsed Card */}
      <motion.div
        layoutId={`card-${resource.id}`}
        onClick={() => setExpanded(true)}
        className="relative flex flex-col justify-between p-4 bg-white rounded-2xl border border-neutral-200/60 shadow-sm hover:shadow-md cursor-pointer group select-none transition-shadow min-h-[220px]"
        ref={containerRef}
      >
        {/* Border beam on hover */}
        <BorderBeam
          lightColor="rgba(212, 163, 115, 0.6)"
          duration={8}
          borderWidth={1.5}
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Platform badge */}
        <span className="absolute top-3 right-3 text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-500 font-medium z-10">
          {platform}
        </span>

        {/* Content */}
        <div className="relative z-10">
          <div className="text-sm font-medium text-neutral-800 mt-2">{resource.title}</div>
          {resource.note && (
            <div className="text-xs text-neutral-400 line-clamp-2 mt-1">{resource.note}</div>
          )}
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between mt-3">
          <span className="flex items-center gap-1 text-xs text-neutral-400 hover:text-neutral-900 transition-colors">
            <ArrowUpRight size={13} /> 打开
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(resource.id) }}
            className="opacity-0 group-hover:opacity-100 text-[11px] text-neutral-300 hover:text-red-500 transition-all"
          >
            删除
          </button>
        </div>
      </motion.div>

      {/* Expanded Modal */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            key={`overlay-${resource.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ backdropFilter: 'blur(8px)', background: 'rgba(255,255,255,0.4)' }}
            onClick={(e) => { if (e.target === e.currentTarget) setExpanded(false) }}
          >
            <motion.div
              layoutId={`card-${resource.id}`}
              className="w-full max-w-4xl max-h-[80vh] bg-white rounded-2xl border border-neutral-200/60 shadow-xl overflow-hidden flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setExpanded(false)}
                className="absolute top-4 right-4 z-20 p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-500 transition-colors"
              >
                <X size={16} />
              </button>

              {/* Left Panel (40%) */}
              <div className="w-full md:w-[40%] p-6 flex flex-col justify-between border-r border-neutral-100">
                <div>
                  <span className="inline-block text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-500 font-medium mb-3">
                    {platform}
                  </span>
                  <h2 className="text-lg font-semibold text-neutral-900 mb-2">{resource.title}</h2>
                  <p className="text-sm text-neutral-500 leading-relaxed">{resource.note || '暂无描述'}</p>
                  <div className="flex gap-2 mt-4">
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-500">
                      {catLabel}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCopy}
                  className="w-full bg-neutral-900 text-white text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5 font-medium hover:bg-neutral-800 transition-all mt-6"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? '已复制' : '📋 复制安装指令'}
                </button>
              </div>

              {/* Right Panel (60%) */}
              <div className="w-full md:w-[60%] bg-neutral-50 p-6 overflow-y-auto">
                <div className="text-xs font-mono text-neutral-500 mb-3">// 安装指令 / 配置代码</div>
                <pre className="text-xs leading-relaxed text-neutral-700 font-mono whitespace-pre-wrap bg-white border border-neutral-200 rounded-xl p-4">
                  {resource.image_url ? (
                    <span className="text-neutral-400"># 预览地址: {resource.image_url}</span>
                  ) : (
                    <span className="text-neutral-400"># 暂无代码片段</span>
                  )}
                  {'\n'}

                  {/* If it's a 21st.dev resource, show a CLI install command */}
                  {resource.source === '21st' && (
                    <span className="text-neutral-700">
                      {'\n'}npx shadcn@latest add {resource.url.split('/').pop() || 'component'}
                    </span>
                  )}
                  {resource.source === 'v0' && (
                    <span className="text-neutral-700">
                      {'\n'}v0 add {resource.url.split('/').pop() || 'ui'}
                    </span>
                  )}
                  {resource.source === 'bento' && (
                    <span className="text-neutral-700">
                      {'\n'}# 参考布局: {resource.url}
                    </span>
                  )}
                  {'\n'}
                  {'\n'}<span className="text-neutral-400">// 资源链接</span>
                  {'\n'}{resource.url}
                </pre>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

type UIResourceItem = {
  id: string
  title: string
  description: string
  src: string
  category: 'component' | 'layout' | 'template'
  platform: '21st.dev' | 'v0.dev' | 'Bento Grids' | 'Other'
  cliCommand?: string
  codeSnippet?: string
}

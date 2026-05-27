'use client'

import { useEffect, useState, useCallback } from 'react'
import { Copy, Check, SendHorizonal, Plus, Trash2, SlidersHorizontal, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { usePromptStore } from '@/store/usePromptStore'
import { useAgentStore } from '@/store/agentStore'
import { useMediaQuery } from '@/hooks/useMediaQuery'

const BUILT_IN_TEMPLATES = [
  {
    title: '写 PRD',
    scene: '需求文档',
    content: `请帮我写一份产品需求文档。
功能名称：[填写]
目标用户：[填写]
核心场景：[填写]
请先确认以上信息后开始撰写`,
  },
  {
    title: '整理会议纪要',
    scene: '会议记录',
    content: `请帮我整理以下会议记录，
提取：参会人、核心决策、行动项（含负责人和截止时间）、
待确认事项。会议记录如下：`,
  },
  {
    title: '竞品分析',
    scene: '竞品研究',
    content: `请帮我对以下产品进行竞品分析，
输出：核心功能对比、差异化优势、用户体验评估、
可借鉴之处。产品名称：[填写]`,
  },
  {
    title: '需求拆解',
    scene: '开发任务',
    content: `请将以下产品需求拆解为开发任务，
按 P0/P1/P2 标注优先级，
估算每个任务的工作量（小时）。
需求描述：`,
  },
  {
    title: '用户故事',
    scene: '敏捷开发',
    content: `请将以下需求转化为用户故事格式：
作为[用户角色]，我希望[功能]，以便[价值]。
并为每个故事添加验收标准。
需求：`,
  },
  {
    title: '复盘报告',
    scene: '产品复盘',
    content: `请帮我写一份产品复盘报告，
结构：目标回顾、数据表现、做得好的、
做得不好的、下期改进计划。
复盘周期和产品信息：`,
  },
]

// ── BuiltInCard ────────────────────────────────────────────────────
function BuiltInCard({
  tpl,
  copiedId,
  sending,
  onCopy,
  onSendToAgent,
}: {
  tpl: (typeof BUILT_IN_TEMPLATES)[number]
  copiedId: string | null
  sending: boolean
  onCopy: (content: string, id: string) => void
  onSendToAgent: (content: string) => void
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTemplate, setEditedTemplate] = useState(tpl.content)
  const id = `builtin-${tpl.title}`
  const isCopied = copiedId === id
  const displayContent = isEditing ? editedTemplate : tpl.content

  return (
    <div
      className="relative flex flex-col shrink-0"
      style={{
        minWidth: 220,
        background: 'var(--surface)',
        border: '0.5px solid var(--border)',
        borderRadius: 'var(--r)',
        padding: '12px 14px',
      }}
    >
      <div style={{ fontSize: 11, color: 'var(--accent)', marginBottom: 4 }}>{tpl.scene}</div>
      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', marginBottom: 6 }}>{tpl.title}</div>

      {isEditing ? (
        <textarea
          value={editedTemplate}
          onChange={(e) => setEditedTemplate(e.target.value)}
          className="w-full h-[84px] p-2 text-xs leading-relaxed border border-amber-200 bg-amber-50/30 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500 text-neutral-700 resize-none font-sans"
          style={{ marginBottom: 10 }}
        />
      ) : (
        <div
          className="text-xs leading-relaxed text-neutral-500"
          style={{ marginBottom: 10, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}
        >
          {tpl.content}
        </div>
      )}

      <div className="flex items-center gap-2" style={{ marginTop: 'auto' }}>
        {isEditing ? (
          <button onClick={() => setIsEditing(false)}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-amber-600 hover:bg-amber-700 rounded-xl transition-all">
            <Check size={12} /> 完成
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-neutral-600 bg-neutral-100 hover:bg-neutral-200/80 rounded-xl transition-all">
            <SlidersHorizontal size={12} /> 定制
          </button>
        )}
        <button onClick={() => onCopy(displayContent, id)}
          className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-neutral-500 bg-neutral-100 hover:bg-neutral-200/70 rounded-xl transition-all">
          {isCopied ? <Check size={12} /> : <Copy size={12} />} {isCopied ? '已复制' : '复制'}
        </button>
        <button onClick={() => onSendToAgent(displayContent)}
          disabled={sending}
          className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-xl transition-all"
          style={{ opacity: sending ? 0.6 : 1, cursor: sending ? 'not-allowed' : 'pointer' }}>
          {sending ? <Loader2 size={12} className="animate-spin" /> : <SendHorizonal size={12} />} {sending ? '发送中…' : '发送到 Agent'}
        </button>
      </div>

      {isEditing && (
        <button onClick={() => setEditedTemplate(tpl.content)}
          className="absolute top-2 right-2 text-[10px] text-neutral-400 hover:text-neutral-600 underline">
          恢复默认
        </button>
      )}
    </div>
  )
}

// ── MyPromptCard ───────────────────────────────────────────────────
function MyPromptCard({
  prompt,
  copiedId,
  sending,
  onCopy,
  onSendToAgent,
  onDelete,
}: {
  prompt: { id: string; title: string; content: string; category?: string }
  copiedId: string | null
  sending: boolean
  onCopy: (content: string, id: string) => void
  onSendToAgent: (content: string) => void
  onDelete: (id: string) => void
}) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const isCopied = copiedId === prompt.id
  const preview = prompt.content.length > 120 ? prompt.content.slice(0, 120) + '…' : prompt.content

  return (
    <div
      className="group relative"
      style={{
        background: 'var(--surface)', border: '0.5px solid var(--border)',
        borderRadius: 'var(--r)', padding: '14px 16px',
        display: 'flex', flexDirection: 'column',
      }}
      onMouseLeave={() => setShowDeleteConfirm(false)}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 11, color: 'var(--accent)' }}>{prompt.category}</span>
      </div>

      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', margin: '6px 0 4px' }}>{prompt.title}</div>

      <div style={{ fontSize: 12, color: 'var(--text3)', lineHeight: 1.6, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' } as React.CSSProperties}>
        {preview}
      </div>

      <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
        <button onClick={() => onCopy(prompt.content, prompt.id)}
          className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-neutral-500 bg-neutral-100 hover:bg-neutral-200/70 rounded-xl transition-all">
          {isCopied ? <Check size={12} /> : <Copy size={12} />} {isCopied ? '已复制' : '复制'}
        </button>
        <button onClick={() => onSendToAgent(prompt.content)}
          disabled={sending}
          className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-xl transition-all"
          style={{ opacity: sending ? 0.6 : 1, cursor: sending ? 'not-allowed' : 'pointer' }}>
          {sending ? <Loader2 size={12} className="animate-spin" /> : <SendHorizonal size={12} />} {sending ? '发送中…' : '发送到 Agent'}
        </button>
      </div>

      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-200 z-10">
        {showDeleteConfirm ? (
          <div
            className="flex items-center gap-1 bg-white border border-red-200 p-1 rounded-lg shadow-sm text-[10px]"
            onMouseLeave={() => setShowDeleteConfirm(false)}
          >
            <span className="text-red-500 font-medium px-1">确定删除？</span>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(prompt.id) }}
              className="bg-red-500 text-white px-1.5 py-0.5 rounded hover:bg-red-600"
            >
              是
            </button>
          </div>
        ) : (
          <button
            onClick={(e) => { e.stopPropagation(); setShowDeleteConfirm(true) }}
            className="p-1.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </div>
  )
}

// ── Main Page ──────────────────────────────────────────────────────
export default function PromptLibrary() {
  const { prompts, fetchPrompts, addPrompt, deletePrompt } = usePromptStore()
  const { sendMessage, startConversation } = useAgentStore()
  const router = useRouter()

  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [formTitle, setFormTitle] = useState('')
  const [formScene, setFormScene] = useState('')
  const [formContent, setFormContent] = useState('')
  const [sending, setSending] = useState(false)
  const isMobile = useMediaQuery('(max-width: 768px)')

  useEffect(() => { fetchPrompts() }, [fetchPrompts])

  const handleCopy = useCallback(async (content: string, id: string) => {
    await navigator.clipboard.writeText(content)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1500)
  }, [])

  const handleSendToAgent = useCallback(async (content: string) => {
    setSending(true)
    try {
      await startConversation()
      await sendMessage(content)
      router.push('/agent')
    } finally {
      setSending(false)
    }
  }, [startConversation, sendMessage, router])

  const handleDelete = useCallback(async (id: string) => {
    await deletePrompt(id)
    toast.success('已删除')
  }, [deletePrompt])

  const handleCreate = useCallback(async () => {
    if (!formTitle.trim() || !formContent.trim()) return
    await addPrompt({
      title: formTitle.trim(),
      content: formContent.trim(),
      category: formScene.trim() || '其他',
      tags: formScene.trim() ? [formScene.trim()] : [],
    })
    setFormTitle(''); setFormScene(''); setFormContent('')
    setModalOpen(false)
    toast.success('Prompt 已创建')
  }, [formTitle, formScene, formContent, addPrompt])

  return (
    <div style={{ background: 'var(--bg)', height: '100%', overflowY: 'auto', padding: '28px 32px' }}>
      <style>{`
        .scrollbar-builtin {
          scrollbar-width: thin;
          scrollbar-color: transparent transparent;
          transition: scrollbar-color 0.2s;
        }
        .scrollbar-builtin:hover {
          scrollbar-color: rgba(163, 163, 163, 0.5) transparent;
        }
        .scrollbar-builtin::-webkit-scrollbar { height: 4px; }
        .scrollbar-builtin::-webkit-scrollbar-track { background: transparent; }
        .scrollbar-builtin::-webkit-scrollbar-thumb { background: transparent; border-radius: 4px; }
        .scrollbar-builtin:hover::-webkit-scrollbar-thumb { background: rgba(163, 163, 163, 0.5); }
      `}</style>

      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <h1 style={{ fontSize: 20, fontWeight: 600, color: 'var(--text)', margin: 0 }}>Prompt 库</h1>
        <button onClick={() => setModalOpen(true)}
          style={{ background: 'var(--accent)', color: '#1a1000', border: 'none', borderRadius: 'var(--r)', padding: '7px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Plus size={14} /> 新建 Prompt
        </button>
      </div>

      {/* Built-in templates */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 12, color: 'var(--text3)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>内置模板</div>
        <div className="scrollbar-builtin" style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
          {BUILT_IN_TEMPLATES.map((tpl) => (
            <BuiltInCard key={tpl.title} tpl={tpl} copiedId={copiedId} sending={sending} onCopy={handleCopy} onSendToAgent={handleSendToAgent} />
          ))}
        </div>
      </div>

      {/* My Prompts */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <span style={{ fontSize: 12, color: 'var(--text3)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>我的 Prompt</span>
        <span className="ml-2 px-1.5 py-0.5 text-xs font-normal bg-neutral-100 text-neutral-500 rounded-full border border-neutral-200/50">
          {prompts.length}
        </span>
      </div>

      {prompts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text3)', fontSize: 13 }}>还没有自定义 Prompt</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }} className="prompt-my-grid">
          {prompts.map((prompt) => (
            <MyPromptCard
              key={prompt.id}
              prompt={prompt}
              copiedId={copiedId}
              sending={sending}
              onCopy={handleCopy}
              onSendToAgent={handleSendToAgent}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* New Prompt Modal */}
      {modalOpen && (
        <>
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 100 }} onClick={() => setModalOpen(false)} />
          <div className={isMobile ? 'prompt-modal-sheet' : ''} style={isMobile ? {
            position: 'fixed',
            bottom: 0, left: 0, right: 0,
            background: 'var(--surface)',
            border: '0.5px solid var(--border2)',
            borderRadius: '16px 16px 0 0',
            padding: 24,
            paddingBottom: 'env(safe-area-inset-bottom)',
            zIndex: 101,
            maxHeight: '85vh',
            overflowY: 'auto',
          } : {
            position: 'fixed',
            top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 480,
            maxWidth: '90vw',
            background: 'var(--surface)',
            border: '0.5px solid var(--border2)',
            borderRadius: 'var(--r)',
            padding: 24,
            zIndex: 101,
          }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 16 }}>新建 Prompt</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 4 }}>标题 *</div>
                <input value={formTitle} onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Prompt 名称"
                  style={{ width: '100%', background: 'var(--surface2)', border: '0.5px solid var(--border2)', borderRadius: 'var(--r)', padding: '8px 12px', color: 'var(--text)', fontSize: 13, outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 4 }}>场景标签</div>
                <input value={formScene} onChange={(e) => setFormScene(e.target.value)}
                  placeholder="如「需求分析」「竞品」"
                  style={{ width: '100%', background: 'var(--surface2)', border: '0.5px solid var(--border2)', borderRadius: 'var(--r)', padding: '8px 12px', color: 'var(--text)', fontSize: 13, outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 4 }}>内容 *</div>
                <textarea value={formContent} onChange={(e) => setFormContent(e.target.value)}
                  placeholder="编写 Prompt 模板，使用 [变量] 作为占位符..."
                  rows={6}
                  style={{ width: '100%', background: 'var(--surface2)', border: '0.5px solid var(--border2)', borderRadius: 'var(--r)', padding: '8px 12px', color: 'var(--text)', fontSize: 13, outline: 'none', resize: 'vertical', minHeight: 120, boxSizing: 'border-box', fontFamily: 'inherit', lineHeight: 1.6 }} />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 20 }}>
              <button onClick={() => { setModalOpen(false); setFormTitle(''); setFormScene(''); setFormContent('') }}
                style={{ padding: '7px 16px', fontSize: 13, border: '0.5px solid var(--border)', borderRadius: 'var(--r)', background: 'var(--surface)', color: 'var(--text2)', cursor: 'pointer' }}>取消</button>
              <button onClick={handleCreate}
                disabled={!formTitle.trim() || !formContent.trim()}
                style={{ padding: '7px 16px', fontSize: 13, fontWeight: 500, border: 'none', borderRadius: 'var(--r)',
                  background: !formTitle.trim() || !formContent.trim() ? 'var(--surface2)' : 'var(--accent)',
                  color: !formTitle.trim() || !formContent.trim() ? 'var(--text3)' : '#1a1000',
                  cursor: !formTitle.trim() || !formContent.trim() ? 'not-allowed' : 'pointer' }}>创建</button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

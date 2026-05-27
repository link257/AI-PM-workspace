'use client'

import { useState, useCallback } from 'react'
import { Sparkles } from 'lucide-react'
import { useMemoStore } from '@/store/useMemoStore'

export default function QuickAddMemo() {
  const { addMemo } = useMemoStore()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [type, setType] = useState<'prompt' | 'idea'>('idea')
  const [tagInput, setTagInput] = useState('')
  const [saving, setSaving] = useState(false)

  const parseTags = (input: string): string[] =>
    input
      .split(/[,，\s]+/)
      .map((t) => t.trim())
      .filter(Boolean)

  const handleSave = useCallback(async () => {
    if (!title.trim() || !content.trim()) return
    setSaving(true)
    try {
      await addMemo({
        title: title.trim(),
        content: content.trim(),
        type,
        tags: parseTags(tagInput),
      })
      setTitle('')
      setContent('')
      setTagInput('')
    } catch (e) {
      console.error('【AIPM】QuickAddMemo 保存异常:', e)
    } finally {
      setSaving(false)
    }
  }, [title, content, type, tagInput, addMemo])

  return (
    <div
      style={{
        background: 'var(--surface)',
        border: '0.5px solid var(--border)',
        borderRadius: 'var(--r)',
        padding: '16px 18px',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 6 }}>
        <Sparkles size={14} style={{ color: 'var(--accent)' }} />
        闪念速记
      </div>

      {/* Title */}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="标题"
        style={{
          width: '100%',
          height: 36,
          fontSize: 13,
          color: 'var(--text)',
          background: 'var(--surface2)',
          border: '0.5px solid var(--border)',
          borderRadius: 6,
          padding: '0 12px',
          outline: 'none',
          flexShrink: 0,
        }}
      />

      {/* Content */}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="记录一闪而过的想法，或粘贴一段 Prompt…"
        style={{
          width: '100%',
          minHeight: 80,
          fontSize: 12,
          lineHeight: 1.7,
          color: 'var(--text)',
          background: 'var(--surface2)',
          border: '0.5px solid var(--border)',
          borderRadius: 6,
          padding: '8px 12px',
          outline: 'none',
          resize: 'none',
          fontFamily: 'inherit',
          flexShrink: 0,
        }}
      />

      {/* Bottom row: controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        {/* Left: type toggle + tags */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
          {/* Type toggle */}
          <div
            style={{
              display: 'flex',
              borderRadius: 6,
              border: '0.5px solid var(--border)',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <button
              onClick={() => setType('idea')}
              style={{
                fontSize: 11,
                fontWeight: 500,
                padding: '5px 12px',
                border: 'none',
                cursor: 'pointer',
                background: type === 'idea' ? 'var(--accent)' : 'transparent',
                color: type === 'idea' ? '#0f0d0b' : 'var(--text2)',
              }}
            >
              💡 灵感
            </button>
            <button
              onClick={() => setType('prompt')}
              style={{
                fontSize: 11,
                fontWeight: 500,
                padding: '5px 12px',
                border: 'none',
                cursor: 'pointer',
                background: type === 'prompt' ? 'var(--accent)' : 'transparent',
                color: type === 'prompt' ? '#0f0d0b' : 'var(--text2)',
              }}
            >
              ✦ Prompt
            </button>
          </div>

          {/* Tags input */}
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            placeholder="标签（空格/逗号分隔）"
            style={{
              flex: 1,
              minWidth: 140,
              height: 32,
              fontSize: 12,
              color: 'var(--text)',
              background: 'var(--surface2)',
              border: '0.5px solid var(--border)',
              borderRadius: 6,
              padding: '0 10px',
              outline: 'none',
            }}
          />
        </div>

        {/* Right: save */}
        <button
          onClick={handleSave}
          disabled={saving || !title.trim() || !content.trim()}
          style={{
            height: 32,
            fontSize: 12,
            fontWeight: 600,
            padding: '0 18px',
            borderRadius: 6,
            border: 'none',
            flexShrink: 0,
            background: saving || !title.trim() || !content.trim() ? 'var(--surface2)' : 'var(--accent)',
            color: saving || !title.trim() || !content.trim() ? 'var(--text3)' : '#0f0d0b',
            cursor: saving || !title.trim() || !content.trim() ? 'not-allowed' : 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          {saving ? '保存中…' : '闪念保存'}
        </button>
      </div>
    </div>
  )
}

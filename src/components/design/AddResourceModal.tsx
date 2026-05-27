'use client'

import { useState } from 'react'
import { ResourceSource, ResourceCategory, DesignResource } from '@/lib/types'
import { RESOURCE_SOURCES, RESOURCE_CATEGORIES } from '@/lib/constants'

interface Props {
  open: boolean
  onClose: () => void
  onAdd: (data: Omit<DesignResource, 'id' | 'created_at'>) => void
  isMobile?: boolean
}

export default function AddResourceModal({ open, onClose, onAdd, isMobile }: Props) {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [source, setSource] = useState<ResourceSource>('21st')
  const [category, setCategory] = useState<ResourceCategory>('component')
  const [note, setNote] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  if (!open) return null

  const handleSave = () => {
    if (!title.trim() || !url.trim()) return
    onAdd({
      title: title.trim(),
      url: url.trim(),
      source,
      category,
      note: note.trim(),
      image_url: imageUrl.trim(),
      tags: [],
    })
    setTitle(''); setUrl(''); setSource('21st')
    setCategory('component'); setNote(''); setImageUrl('')
    onClose()
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'var(--surface2)',
    border: '0.5px solid var(--border2)',
    borderRadius: 'var(--r)',
    padding: '8px 12px',
    color: 'var(--text)',
    fontSize: 13,
    outline: 'none',
    boxSizing: 'border-box',
  }

  const labelStyle: React.CSSProperties = {
    fontSize: 12,
    color: 'var(--text3)',
    marginBottom: 4,
  }

  return (
    <>
      <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 100 }}
        onClick={onClose} />
      <div className={isMobile ? 'design-modal-sheet' : ''} style={isMobile ? {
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
        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 16 }}>
          添加设计资源
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <div style={labelStyle}>标题 *</div>
            <input value={title} onChange={e => setTitle(e.target.value)}
              style={inputStyle} placeholder="资源名称" />
          </div>
          <div>
            <div style={labelStyle}>链接 *</div>
            <input value={url} onChange={e => setUrl(e.target.value)}
              style={inputStyle} placeholder="https://..." />
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ flex: 1 }}>
              <div style={labelStyle}>来源</div>
              <select value={source} onChange={e => setSource(e.target.value as ResourceSource)}
                style={{ ...inputStyle, cursor: 'pointer' }}>
                {Object.entries(RESOURCE_SOURCES).map(([key, val]) => (
                  <option key={key} value={key}>{val.label}</option>
                ))}
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <div style={labelStyle}>分类</div>
              <select value={category} onChange={e => setCategory(e.target.value as ResourceCategory)}
                style={{ ...inputStyle, cursor: 'pointer' }}>
                {Object.entries(RESOURCE_CATEGORIES).map(([key, val]) => (
                  <option key={key} value={key}>{val}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <div style={labelStyle}>备注（选填）</div>
            <textarea value={note} onChange={e => setNote(e.target.value)}
              style={{ ...inputStyle, resize: 'vertical', minHeight: 60 }}
              placeholder="使用场景或备注" />
          </div>
          <div>
            <div style={labelStyle}>图片链接（选填）</div>
            <input value={imageUrl} onChange={e => setImageUrl(e.target.value)}
              style={inputStyle} placeholder="截图或预览图链接" />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 20 }}>
          <button onClick={onClose}
            style={{
              padding: '7px 16px', fontSize: 13,
              border: '0.5px solid var(--border)', borderRadius: 'var(--r)',
              background: 'var(--surface)', color: 'var(--text2)', cursor: 'pointer',
            }}>
            取消
          </button>
          <button onClick={handleSave}
            disabled={!title.trim() || !url.trim()}
            style={{
              padding: '7px 16px', fontSize: 13, fontWeight: 500,
              border: 'none', borderRadius: 'var(--r)',
              background: !title.trim() || !url.trim() ? 'var(--surface2)' : 'var(--accent)',
              color: !title.trim() || !url.trim() ? 'var(--text3)' : '#1a1000',
              cursor: !title.trim() || !url.trim() ? 'not-allowed' : 'pointer',
            }}>
            保存
          </button>
        </div>
      </div>
    </>
  )
}

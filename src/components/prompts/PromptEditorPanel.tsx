'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import { Wand2, Star, History, RotateCcw, Archive, Save, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { usePromptStore, CATEGORIES } from '@/store/usePromptStore'

interface PromptEditorPanelProps {
  onClose?: () => void
}

const i = (overrides: React.CSSProperties = {}): React.CSSProperties => overrides

export default function PromptEditorPanel({ onClose }: PromptEditorPanelProps) {
  const {
    activePrompt, versions, versionsLoading,
    addPrompt, updatePrompt, deletePrompt, setActivePrompt,
    saveVersion, fetchVersions, updateRating,
  } = usePromptStore()

  const [saving, setSaving] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setLocalCategory] = useState('requirement')
  const [tagInput, setTagInput] = useState('')
  const [variableValues, setVariableValues] = useState<Record<string, string>>({})
  const [viewTab, setViewTab] = useState<'editor' | 'versions'>('editor')
  const [rating, setRating] = useState(0)
  const [notes, setNotes] = useState('')
  const [versionNote, setVersionNote] = useState('')
  const [versioning, setVersioning] = useState(false)

  useEffect(() => {
    if (activePrompt) {
      setTitle(activePrompt.title)
      setContent(activePrompt.content)
      setLocalCategory(activePrompt.category)
      setTagInput(activePrompt.tags?.join(' ') || '')
      setRating(activePrompt.rating || 0)
      setNotes(activePrompt.notes || '')
      setVariableValues({})
      setViewTab('editor')
      fetchVersions(activePrompt.id)
    } else {
      setTitle(''); setContent(''); setLocalCategory('requirement')
      setTagInput(''); setRating(0); setNotes(''); setVariableValues({}); setViewTab('editor')
    }
  }, [activePrompt, fetchVersions])

  const variables = useMemo(() => {
    const matches = content.match(/\[(.*?)\]/g)
    if (!matches) return []
    return [...new Set(matches.map((m) => m.slice(1, -1)))]
  }, [content])

  const compiledPrompt = useMemo(() => {
    let result = content
    for (const v of variables) { result = result.split(`[${v}]`).join(variableValues[v] || `[${v}]`) }
    return result
  }, [content, variables, variableValues])

  const handleSave = useCallback(async () => {
    if (!title.trim() || !content.trim()) return
    setSaving(true)
    const tags = tagInput.split(/[\s,，]+/).filter(Boolean)
    if (activePrompt) {
      await updatePrompt(activePrompt.id, { title: title.trim(), content: content.trim(), category, tags, rating, notes })
      toast.success('提示词已更新')
    } else {
      await addPrompt({ title: title.trim(), content: content.trim(), category, tags })
      toast.success('提示词已创建')
    }
    setSaving(false)
    onClose?.()
  }, [title, content, category, tagInput, rating, notes, activePrompt, updatePrompt, addPrompt, onClose])

  const handleSaveVersion = useCallback(async () => {
    if (!activePrompt || !content.trim()) return
    setVersioning(true)
    await saveVersion(activePrompt.id, content, versionNote || '无备注')
    setVersionNote('')
    setVersioning(false)
    toast.success('版本已存档')
  }, [activePrompt, content, versionNote, saveVersion])

  const handleRestore = useCallback((v: typeof versions[0]) => {
    setContent(v.content)
    toast.success('已恢复至该版本')
  }, [])

  const handleStarClick = useCallback((star: number) => {
    setRating(star)
    if (activePrompt) updateRating(activePrompt.id, star, notes)
  }, [activePrompt, notes, updateRating])

  const handleDelete = useCallback(async () => {
    if (!activePrompt) return
    if (confirm('确认删除此提示词？')) { await deletePrompt(activePrompt.id); toast.success('已删除'); onClose?.() }
  }, [activePrompt, deletePrompt, onClose])

  const renderStars = (current: number, interactive = false) => (
    <div style={{ display: 'flex', gap: 4 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <button key={s} onClick={() => interactive && handleStarClick(s)} disabled={!interactive}
          style={{
            background: 'none', border: 'none', padding: 0, fontSize: 16, cursor: interactive ? 'pointer' : 'default',
            color: s <= current ? 'var(--accent)' : 'var(--border2)',
            transition: 'transform 0.15s',
          }}
        >
          {s <= current ? '★' : '☆'}
        </button>
      ))}
    </div>
  )

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'var(--surface2)',
    border: '0.5px solid var(--border)',
    borderRadius: 8,
    padding: '8px 14px',
    color: 'var(--text)',
    fontSize: 13,
    outline: 'none',
    boxSizing: 'border-box',
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--bg)' }}>
      {/* Header */}
      <div style={{
        height: 48, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 20px', borderBottom: '0.5px solid var(--border)', flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {activePrompt ? activePrompt.title : '新建提示词'}
          </span>
          {activePrompt && renderStars(rating)}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          <button onClick={() => setViewTab('editor')}
            style={{
              fontSize: 12, fontWeight: 500, padding: '4px 10px', borderRadius: 6, border: 'none', cursor: 'pointer',
              background: viewTab === 'editor' ? '#171717' : 'transparent',
              color: viewTab === 'editor' ? '#fff' : 'var(--text2)',
            }}>
            编辑
          </button>
          {activePrompt && (
            <button onClick={() => setViewTab('versions')}
              style={{
                fontSize: 12, fontWeight: 500, padding: '4px 10px', borderRadius: 6, border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 4,
                background: viewTab === 'versions' ? '#171717' : 'transparent',
                color: viewTab === 'versions' ? '#fff' : 'var(--text2)',
              }}>
              <History size={12} /> 版本
            </button>
          )}
          {activePrompt && (
            <button onClick={handleDelete}
              style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', padding: 4 }}>
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>

      {viewTab === 'editor' ? (
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* 提示词名称 */}
          <input value={title} onChange={(e) => setTitle(e.target.value)}
            placeholder="提示词名称" style={{ ...inputStyle, height: 40, fontSize: 14 }} />

          {/* 分类 */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {CATEGORIES.map((cat) => (
              <button key={cat.key} onClick={() => setLocalCategory(cat.key)}
                style={{
                  fontSize: 12, fontWeight: 500, padding: '4px 12px',
                  borderRadius: 999, border: '0.5px solid var(--border)', cursor: 'pointer',
                  background: category === cat.key ? '#171717' : 'transparent',
                  color: category === cat.key ? '#fff' : 'var(--text2)',
                  transition: 'all 0.15s',
                }}>
                {cat.label}
              </button>
            ))}
          </div>

          {/* 标签 */}
          <input value={tagInput} onChange={(e) => setTagInput(e.target.value)}
            placeholder="标签（空格/逗号分隔）" style={inputStyle} />

          {/* 内容 */}
          <textarea value={content} onChange={(e) => setContent(e.target.value)}
            placeholder="在这里编写提示词，使用 [变量] 作为占位符..."
            rows={6}
            style={{ ...inputStyle, minHeight: 120, resize: 'vertical', fontFamily: 'monospace', lineHeight: 1.7 }} />

          {/* 变量注入 */}
          {variables.length > 0 && (
            <div style={{ background: 'var(--surface2)', border: '0.5px solid var(--border)', borderRadius: 8, padding: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Wand2 size={13} /> 变量注入
              </div>
              {variables.map((v) => (
                <div key={v} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: 'var(--text3)', minWidth: 60, flexShrink: 0, fontFamily: 'monospace' }}>[{v}]</span>
                  <input value={variableValues[v] || ''} onChange={(e) => setVariableValues((p) => ({ ...p, [v]: e.target.value }))}
                    placeholder={`输入 ${v}...`} style={{ ...inputStyle, height: 32 }} />
                </div>
              ))}
            </div>
          )}

          {/* 预览 */}
          {variables.length > 0 && (
            <div style={{ background: 'var(--surface2)', border: '0.5px solid var(--border)', borderRadius: 8, padding: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginBottom: 8 }}>拼装预览</div>
              <div style={{ fontSize: 12, lineHeight: 1.7, color: 'var(--text3)', whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>{compiledPrompt}</div>
            </div>
          )}

          {/* 评分 */}
          <div style={{ background: 'var(--surface2)', border: '0.5px solid var(--border)', borderRadius: 8, padding: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginBottom: 8 }}>效果评价</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: 'var(--text3)' }}>评分：</span>
              {renderStars(rating, true)}
            </div>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)}
              placeholder="最佳实践、使用心得、注意事项..."
              rows={2} style={{ ...inputStyle, resize: 'none' }} />
          </div>

          {/* 版本存档 */}
          {activePrompt && (
            <div style={{ display: 'flex', gap: 8 }}>
              <input value={versionNote} onChange={(e) => setVersionNote(e.target.value)}
                placeholder="版本备注..." style={{ ...inputStyle, flex: 1, height: 36 }} />
              <button onClick={handleSaveVersion} disabled={versioning}
                style={{
                  height: 36, padding: '0 14px', fontSize: 12, fontWeight: 500,
                  borderRadius: 8, border: '0.5px solid var(--border)',
                  background: 'var(--surface)', color: 'var(--text2)', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap',
                }}>
                <Archive size={13} /> {versioning ? '存档中...' : '存档版本'}
              </button>
            </div>
          )}

          {/* 底部按钮 */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 8, borderTop: '0.5px solid var(--border)' }}>
            <button onClick={onClose}
              style={{
                height: 36, padding: '0 16px', fontSize: 13, fontWeight: 500,
                borderRadius: 8, border: '0.5px solid var(--border)',
                background: 'var(--surface)', color: 'var(--text2)', cursor: 'pointer',
              }}>
              取消
            </button>
            <button onClick={handleSave}
              disabled={saving || !title.trim() || !content.trim()}
              style={{
                height: 36, padding: '0 16px', fontSize: 13, fontWeight: 600,
                borderRadius: 8, border: 'none', cursor: saving || !title.trim() || !content.trim() ? 'not-allowed' : 'pointer',
                background: saving || !title.trim() || !content.trim() ? 'var(--surface2)' : '#171717',
                color: saving || !title.trim() || !content.trim() ? 'var(--text3)' : '#fff',
                display: 'flex', alignItems: 'center', gap: 6,
              }}>
              <Save size={14} /> {saving ? '保存中...' : activePrompt ? '确认保存' : '创建提示词'}
            </button>
          </div>
        </div>
      ) : (
        /* 版本历史 */
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <History size={15} /> 版本记录
          </div>
          {versionsLoading ? (
            <div style={{ textAlign: 'center', padding: 40, fontSize: 13, color: 'var(--text3)' }}>加载中...</div>
          ) : versions.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40, fontSize: 13, color: 'var(--text3)' }}>暂无版本记录。保存提示词后可通过「存档版本」创建快照。</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {versions.map((v) => (
                <div key={v.id} style={{
                  background: 'var(--surface)', border: '0.5px solid var(--border)', borderRadius: 8, padding: '10px 14px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: 13, color: 'var(--text)', marginBottom: 2 }}>{v.note}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)' }}>{new Date(v.created_at).toLocaleDateString('zh-CN')}</div>
                  </div>
                  <button onClick={() => handleRestore(v)}
                    style={{
                      height: 30, padding: '0 12px', fontSize: 12, fontWeight: 500,
                      borderRadius: 6, border: '0.5px solid var(--border)',
                      background: 'var(--surface2)', color: 'var(--text2)', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0, marginLeft: 10,
                    }}>
                    <RotateCcw size={11} /> 恢复
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

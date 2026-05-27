'use client'

import { useRouter } from 'next/navigation'
import { useDocStore } from '@/store/docStore'

interface Props {
  content: string
}

export default function SaveToDocButton({ content }: Props) {
  const router = useRouter()
  const { createDoc, updateDoc } = useDocStore()

  if (!content.includes('💾 可保存到文档中心')) return null

  const cleanContent = (raw: string): string => {
    return raw
      .replace(/\n*💾\s*可保存到文档中心\s*$/g, '')
      .replace(/^[\s\S]*?(?=^#\s)/m, '')
      .replace(/^(好的|当然|没问题|根据您的需求|以下是|我来帮您?)[^\n]*\n+/g, '')
      .trim()
  }

  const handleSave = async () => {
    await createDoc('prd')
    const docId = useDocStore.getState().activeDoc?.id
    if (docId) {
      await updateDoc(docId, { content: cleanContent(content) })
      router.push('/docs')
    }
  }

  return (
    <div style={{ marginTop: 8 }}>
      <button
        onClick={handleSave}
        style={{
          border: '0.5px solid var(--accent)',
          color: 'var(--accent)',
          borderRadius: 'var(--r)',
          padding: '6px 14px',
          fontSize: 12,
          background: 'transparent',
          cursor: 'pointer',
        }}
      >
        💾 保存到文档中心
      </button>
    </div>
  )
}

import { create } from 'zustand'
import { DesignResource, ResourceSource, ResourceCategory } from '@/lib/types'
import { createClient } from '@/lib/supabase'

interface DesignStore {
  resources: DesignResource[]
  filterSource: ResourceSource | 'all'
  filterCategory: ResourceCategory | 'all'
  searchQuery: string
  loading: boolean

  fetchResources: () => Promise<void>
  addResource: (data: Omit<DesignResource, 'id' | 'created_at'>) => Promise<void>
  deleteResource: (id: string) => Promise<void>
  setFilterSource: (s: ResourceSource | 'all') => void
  setFilterCategory: (c: ResourceCategory | 'all') => void
  setSearchQuery: (q: string) => void
}

export const useDesignStore = create<DesignStore>((set, get) => ({
  resources: [],
  filterSource: 'all',
  filterCategory: 'all',
  searchQuery: '',
  loading: false,

  fetchResources: async () => {
    set({ loading: true })
    const supabase = createClient()
    const { data } = await supabase
      .from('design_resources')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) set({ resources: data as DesignResource[] })
    set({ loading: false })
  },

  addResource: async (data) => {
    const supabase = createClient()
    const { data: newItem } = await supabase
      .from('design_resources')
      .insert(data)
      .select('*')
      .single()
    if (newItem) {
      set(s => ({ resources: [newItem as DesignResource, ...s.resources] }))
    }
  },

  deleteResource: async (id) => {
    const supabase = createClient()
    await supabase.from('design_resources').delete().eq('id', id)
    set(s => ({ resources: s.resources.filter(r => r.id !== id) }))
  },

  setFilterSource: (filterSource) => set({ filterSource }),
  setFilterCategory: (filterCategory) => set({ filterCategory }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
}))

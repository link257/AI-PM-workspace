import { createBrowserClient } from '@supabase/ssr'

export const createClient = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('【AIPM 错误提示】Supabase 环境变量未正确加载，请检查 .env.local 文件！')
  }

  return createBrowserClient(
    supabaseUrl || '',
    supabaseAnonKey || '',
    {
      cookies: {}
    }
  )
}

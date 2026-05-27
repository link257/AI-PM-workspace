import { createClient } from '@supabase/supabase-js'

const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNmbW1lcmpxem9xcXZ1cWtzcHJkIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3OTQxNTAwNiwiZXhwIjoyMDk0OTkxMDA2fQ.Z5SjPqTVTQ6X-uW5kVaC-QFo_uyoyW2Yd3C0x3NbF5c'

async function run() {
  const supabase = createClient('https://cfmmerjqzoqqvuqksprd.supabase.co', KEY, { auth: { persistSession: false } })

  // Test 1: SELECT from research_notes
  const { data: rn, error: rnErr } = await supabase.from('research_notes').select('*').limit(1)
  console.log('research_notes SELECT:', rn ? `OK (${rn.length} rows)` : 'NO_DATA', rnErr?.message || '')

  // Test 2: SELECT from competitors
  const { data: comp, error: compErr } = await supabase.from('competitors').select('*').limit(1)
  console.log('competitors SELECT:', comp ? `OK (${comp.length} rows)` : 'NO_DATA', compErr?.message || '')

  // Test 3: Try INSERT via service_role (should bypass RLS)
  const { data: ins, error: insErr } = await supabase.from('research_notes').insert({
    title: 'test-connection',
    content: 'test',
    category: 'other',
    tags: []
  }).select().single()

  if (ins) {
    console.log('INSERT OK, id:', ins.id)
    // Cleanup
    await supabase.from('research_notes').delete().eq('id', ins.id)
    console.log('Cleanup OK')
  } else {
    console.log('INSERT FAIL:', insErr?.message || 'no data returned')
  }
}

run().catch(console.error)

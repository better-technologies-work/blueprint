import { NextResponse } from 'next/server'
import { supabase } from '../../../lib/supabase'

export async function POST(request: Request) {
  const data = await request.json().catch(() => null)

  // Simulate network + processing latency for the loading state.
  await new Promise((resolve) => setTimeout(resolve, 1600))

  if (!data || !data.email) {
    return NextResponse.json({ ok: false, error: 'Invalid submission' }, { status: 400 })
  }

  console.log('[v1] Business Blueprint submission received:', data)

  try {
    const payload = {
      email: data.email,
      payload: data,
      created_at: new Date().toISOString(),
    }

    const { data: inserted, error } = await supabase.from('submissions').insert([payload]).select().limit(1).single()

    if (error) {
      console.error('Supabase insert error:', error)
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 })
    }

    return NextResponse.json({ ok: true, id: inserted?.id ?? null, receivedAt: inserted?.created_at ?? new Date().toISOString() })
  } catch (err: any) {
    console.error('Unexpected error saving submission:', err)
    return NextResponse.json({ ok: false, error: 'Internal server error' }, { status: 500 })
  }
}

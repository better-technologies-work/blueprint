import { NextResponse } from 'next/server'
import { supabase } from '../../../lib/supabase'

export async function POST(request: Request) {
  const data = await request.json().catch(() => null)

  await new Promise((resolve) => setTimeout(resolve, 1600))

  if (!data || !data.email) {
    return NextResponse.json({ ok: false, error: 'Invalid submission' }, { status: 400 })
  }

  console.log('[v1] Business Blueprint submission received:', data)
const ip =
  request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
  request.headers.get('x-real-ip') ??
  null

const userAgent = request.headers.get('user-agent')
  try {
    const submissionPayload = {
  email: data.email,
  phone: data.phone,
  locale: data.locale,
  status: 'completed',
  source: 'blueprint-web',
  ip,
  user_agent: userAgent,
  image_url: data.imageUrl ?? null,
  payload: data,
  created_at: new Date().toISOString(),
}


    const { data: inserted, error } = await supabase
      .from('submissions')
      .insert([submissionPayload])
      .select()
      .limit(1)
      .single()

    if (error) {
      console.error('Supabase insert error:', error)
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 })
    }

    return NextResponse.json({
      ok: true,
      id: inserted?.id ?? null,
      receivedAt: inserted?.created_at ?? new Date().toISOString()
    })

  } catch (err: any) {
    console.error('Unexpected error saving submission:', err)
    return NextResponse.json({ ok: false, error: 'Internal server error' }, { status: 500 })
  }
}

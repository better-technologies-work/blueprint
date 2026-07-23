import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const data = await request.json().catch(() => null)

  // Simulate network + processing latency for the loading state.
  await new Promise((resolve) => setTimeout(resolve, 1600))

  if (!data || !data.email) {
    return NextResponse.json({ ok: false, error: 'Invalid submission' }, { status: 400 })
  }

  console.log('[v0] Business Blueprint submission received:', data)

  return NextResponse.json({
    ok: true,
    id: `bbp_${Date.now().toString(36)}`,
    receivedAt: new Date().toISOString(),
  })
}

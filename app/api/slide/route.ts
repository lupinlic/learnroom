import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const state = (global as any).__SLIDE || { sessionId: 'demo', index: 0 }
    return NextResponse.json(state)
  } catch (e) {
    return NextResponse.json({ sessionId: 'demo', index: 0 }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const state = { sessionId: body.sessionId || 'demo', index: typeof body.index === 'number' ? body.index : 0 }
    ;(global as any).__SLIDE = state
    return NextResponse.json({ ok: true })
  } catch (e) {
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}

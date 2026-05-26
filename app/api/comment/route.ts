import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const comments = (global as any).__COMMENTS || []
    const id = Date.now()
    const item = { id, ...body, ts: new Date().toISOString() }
    comments.push(item)
    ;(global as any).__COMMENTS = comments
    return NextResponse.json({ ok: true })
  } catch (e) {
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}

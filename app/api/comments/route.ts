import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const sessionId = url.searchParams.get('sessionId') || 'demo'
    const comments = ((global as any).__COMMENTS || []).filter((c: any) => c.sessionId === sessionId)
    return NextResponse.json(comments)
  } catch (e) {
    return NextResponse.json([], { status: 500 })
  }
}

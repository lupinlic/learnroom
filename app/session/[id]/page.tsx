"use client"
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { getCurrentUser, logoutUser } from '../../../lib/auth'

export default function SessionPage() {
  const params = useParams()
  const router = useRouter()
  const [user, setUser] = useState<any | null>(null)
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const sessionId = (params as any)?.id || 'demo'
  const [current, setCurrent] = useState(0)
  const SLIDES = ['/slides/slide1.svg','/slides/slide2.svg','/slides/slide3.svg']

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== 'student') {
      router.replace('/login')
      return
    }
    setUser(currentUser)
    setName(currentUser.displayName)
  }, [router])

  useEffect(()=>{
    let mounted = true
    async function poll() {
      try {
        const res = await fetch('/api/slide')
        const data = await res.json()
        if (!mounted) return
        if (typeof data.index === 'number') setCurrent(data.index)
      } catch (e) {}
    }
    poll()
    const id = setInterval(poll, 1000)
    return ()=>{ mounted=false; clearInterval(id) }
  }, [])

  async function send() {
    if (!text) return
    await fetch('/api/comment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name || (user?.displayName ?? 'Anonymous'), text, sessionId })
    })
    setText('')
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-sky-50 px-6 py-10 text-slate-900">
        <div className="mx-auto max-w-3xl rounded-[28px] bg-white p-8 shadow-[0_24px_80px_rgba(14,165,233,0.12)] ring-1 ring-slate-200">
          <p className="text-slate-700">Đang kiểm tra quyền truy cập...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-sky-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-[28px] bg-white p-6 shadow-[0_24px_80px_rgba(14,165,233,0.12)] ring-1 ring-slate-200">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold">Session {sessionId}</h1>
              <p className="mt-2 text-slate-600">Xem slide hiện tại và gửi bình luận trực tiếp vào màn hình giáo viên.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-sky-100 px-4 py-2 text-sky-800">{user.displayName}</div>
              <button className="rounded-2xl bg-slate-100 px-4 py-2 text-slate-700 transition hover:bg-slate-200" onClick={() => { logoutUser(); router.push('/login') }}>
                Logout
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
              <div className="overflow-hidden rounded-[20px] bg-white shadow-sm">
                <img src={SLIDES[current]} alt={`slide-${current+1}`} className="w-full h-[420px] object-contain bg-white" />
              </div>
              <div className="mt-4 text-sm text-slate-600">Slide {current+1} / {SLIDES.length}</div>
            </div>

            <div className="rounded-[24px] bg-white p-6 shadow-[0_20px_40px_rgba(15,23,42,0.08)] ring-1 ring-slate-200">
              <h2 className="text-xl font-semibold text-slate-900">Gửi phản hồi</h2>
              <div className="mt-5 space-y-4">
                <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
                <textarea className="min-h-[170px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100" placeholder="Your answer / comment" value={text} onChange={e=>setText(e.target.value)} rows={4} />
                <button className="inline-flex w-full items-center justify-center rounded-2xl bg-sky-500 px-5 py-3 text-base font-semibold text-white transition hover:bg-sky-600" onClick={send}>Send</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

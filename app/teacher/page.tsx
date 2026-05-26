"use client"
import React, { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import CommentList from '../../components/CommentList'
import PopupComments from '../../components/PopupComments'
import QRCodeBox from '../../components/QRCodeBox'
import { getCurrentUser, logoutUser } from '../../lib/auth'
import { mockLectures, type Lecture } from '../../lib/lectures'

export default function TeacherPage() {
  const router = useRouter()
  const sessionId = 'demo'
  const [user, setUser] = useState<any | null>(null)
  const [comments, setComments] = useState<any[]>([])
  const [latest, setLatest] = useState<any | null>(null)
  const latestRef = useRef<any | null>(null)
  const [lectures, setLectures] = useState<Lecture[]>(mockLectures)
  const [currentLectureId, setCurrentLectureId] = useState<string>(mockLectures[0].id)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [newLectureTitle, setNewLectureTitle] = useState('')
  const [newLectureDesc, setNewLectureDesc] = useState('')
  const [currentSlide, setCurrentSlide] = useState(0)

  const currentLecture = lectures.find((lecture) => lecture.id === currentLectureId) ?? lectures[0]

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== 'teacher') {
      router.replace('/login')
      return
    }
    setUser(currentUser)
  }, [router])

  useEffect(() => {
    let mounted = true
    async function fetchComments() {
      try {
        const res = await fetch(`/api/comments?sessionId=${sessionId}`)
        const data = await res.json()
        if (!mounted) return
        setComments(data)
        const newest = data && data.length ? data[data.length - 1] : null
        if (newest && newest.id !== latestRef.current?.id) {
          latestRef.current = newest
          setLatest(newest)
        }
      } catch (e) {}
    }
    fetchComments()
    const id = setInterval(fetchComments, 1000)
    return () => { mounted = false; clearInterval(id) }
  }, [])

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const res = await fetch('/api/slide')
        const data = await res.json()
        if (!mounted) return
        if (typeof data.index === 'number') setCurrentSlide(data.index)
      } catch (e) {}
    })()
    return () => { mounted = false }
  }, [])

  const slideCount = currentLecture.slides.length

  async function setSlideIndex(idx: number) {
    const newIndex = (idx + slideCount) % slideCount
    setCurrentSlide(newIndex)
    try {
      await fetch('/api/slide', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ sessionId, index: newIndex }) })
    } catch (e) {}
  }

  function onSelectLecture(id: string) {
    setCurrentLectureId(id)
    setCurrentSlide(0)
    setSlideIndex(0)
    setIsAddOpen(false)
  }

  function addLecture() {
    if (!newLectureTitle.trim()) return
    const nextId = `lecture-${Date.now()}`
    const newLecture: Lecture = {
      id: nextId,
      title: newLectureTitle.trim(),
      description: newLectureDesc.trim() || 'Bài giảng mới để trình chiếu.',
      slides: ['/slides/slide1.svg', '/slides/slide2.svg', '/slides/slide3.svg'],
      createdAt: new Date().toISOString().slice(0, 10),
    }
    setLectures((previous) => [newLecture, ...previous])
    setCurrentLectureId(nextId)
    setCurrentSlide(0)
    setNewLectureTitle('')
    setNewLectureDesc('')
    setIsAddOpen(false)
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
    <div className="min-h-screen bg-sky-50 px-4 py-6 text-slate-900">
      <div className="mx-auto max-w-7xl">
        
        <div className="mb-8 flex flex-col gap-4 rounded-[28px] bg-white/95 p-4 shadow-[0_24px_80px_rgba(14,165,233,0.12)] ring-1 ring-slate-200">
        
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">Giảng dạy realtime</p>
              <h1 className="mt-2 text-2xl font-semibold text-slate-900">Teacher Dashboard</h1>
            </div>
            <div className=" sm:auto-cols-max sm:grid-flow-col sm:justify-end">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">Quét QR</p>
                <QRCodeBox sessionId={sessionId} />
              </div>
              <button className="rounded-2xl mt-5 w-[100px] bg-slate-100 px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-200" onClick={() => { logoutUser(); router.push('/login') }}>
                Logout
              </button>
              
            </div>
          </div>
          <p className="max-w-3xl text-sm leading-6 text-slate-600">Tính năng: chọn bài giảng để trình chiếu, chuyển slide, xem bình luận realtime và hiển thị popup phản hồi trực tiếp trên slide.</p>
        </div>

        <div className="grid gap-5 xl:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-5">
            <div className="rounded-[28px] bg-white p-4 shadow-[0_20px_60px_rgba(15,23,42,0.06)] ring-1 ring-slate-200">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">Danh sách bài giảng</p>
                  <h2 className="mt-1 text-lg font-semibold text-slate-900">Chọn bài giảng</h2>
                </div>
                <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm text-white transition hover:bg-sky-600" onClick={() => setIsAddOpen((open) => !open)}>
                  Thêm bài giảng
                </button>
              </div>
              {isAddOpen && (
                <div className="mt-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <div className="grid gap-3 sm:grid-cols-[1fr_1fr]">
                    <input value={newLectureTitle} onChange={(e) => setNewLectureTitle(e.target.value)} placeholder="Tiêu đề bài giảng" className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100" />
                    <input value={newLectureDesc} onChange={(e) => setNewLectureDesc(e.target.value)} placeholder="Mô tả ngắn" className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100" />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm text-white transition hover:bg-sky-600" onClick={addLecture}>
                      Lưu
                    </button>
                    <button className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50" onClick={() => setIsAddOpen(false)}>
                      Hủy
                    </button>
                  </div>
                </div>
              )}
              <div className="mt-5 grid gap-3">
                {lectures.map((lecture) => (
                  <button key={lecture.id} onClick={() => onSelectLecture(lecture.id)} className={`rounded-3xl border p-3 text-left transition ${lecture.id === currentLectureId ? 'border-sky-500 bg-sky-50 shadow-sm' : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-slate-50'}`}>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>{lecture.createdAt}</span>
                      {lecture.id === currentLectureId && <span className="rounded-full bg-sky-100 px-2 py-1 text-xs text-sky-700">Đang trình chiếu</span>}
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-slate-900">{lecture.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{lecture.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] bg-white p-4 shadow-[0_20px_60px_rgba(15,23,42,0.06)] ring-1 ring-slate-200">
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-3 relative overflow-hidden">
                <img src={currentLecture.slides[currentSlide]} alt={`slide-${currentSlide+1}`} className="w-full h-[420px] rounded-[20px] object-contain bg-white" />
                <PopupComments comment={latest} />
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm text-white transition hover:bg-sky-600" onClick={() => setSlideIndex(currentSlide - 1)}>
                  Prev
                </button>
                <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm text-white transition hover:bg-sky-600" onClick={() => setSlideIndex(currentSlide + 1)}>
                  Next
                </button>
                <div className="text-sm text-slate-600">Slide {currentSlide+1} / {slideCount}</div>
              </div>
            </div>
          </div>

          <aside className="rounded-[28px] bg-white p-4 shadow-[0_20px_60px_rgba(15,23,42,0.06)] ring-1 ring-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Student Comments</h2>
                <p className="mt-1 text-sm text-slate-600">Danh sách phản hồi trong buổi học.</p>
              </div>
            </div>
            <div className="mt-4 max-h-[520px] overflow-auto">
              <CommentList comments={comments} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

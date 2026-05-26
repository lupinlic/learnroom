"use client"
import { type FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { loginUser, mockUsers } from '../../lib/auth'

export default function LoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState('teacher')
  const [password, setPassword] = useState('teacher123')
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      loginUser(username.trim(), password)
      setError('')
      const role = mockUsers.find((u) => u.username === username)?.role
      if (role === 'teacher') {
        router.push('/teacher')
      } else {
        router.push('/session/demo')
      }
    } catch (err) {
      setError('Tên đăng nhập hoặc mật khẩu không đúng')
    }
  }

  return (
    <div className="min-h-screen bg-sky-50 px-6 py-14 text-slate-900">
      <div className="mx-auto max-w-3xl rounded-[32px] bg-white p-8 shadow-[0_24px_80px_rgba(14,165,233,0.12)] ring-1 ring-slate-200">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">Đăng nhập</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">Chọn tài khoản để vào hệ thống</h1>
          <p className="mt-3 text-slate-600">Sử dụng tài khoản giáo viên hoặc học sinh để đăng nhập demo.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Tên đăng nhập</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Mật khẩu</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
            />
          </div>
          {error && <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
          <button className="w-full rounded-2xl bg-sky-500 px-5 py-3 text-base font-semibold text-white transition hover:bg-sky-600" type="submit">
            Đăng nhập
          </button>
        </form>

        <div className="mt-8 rounded-[24px] border border-slate-200 bg-sky-50 p-5">
          <h2 className="text-lg font-semibold text-slate-900">Tài khoản mặc định</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
              <p className="font-semibold text-slate-900">Giáo viên</p>
              <p className="text-slate-600">teacher / teacher123</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
              <p className="font-semibold text-slate-900">Học sinh 1</p>
              <p className="text-slate-600">student1 / student123</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
              <p className="font-semibold text-slate-900">Học sinh 2</p>
              <p className="text-slate-600">student2 / student123</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
              <p className="font-semibold text-slate-900">Học sinh 3</p>
              <p className="text-slate-600">student3 / student123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

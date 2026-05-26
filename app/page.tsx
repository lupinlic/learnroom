import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-sky-50 text-slate-900">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <main className="rounded-[32px] bg-white/95 p-10 shadow-[0_28px_80px_rgba(14,165,233,0.12)] ring-1 ring-slate-200">
          <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-700">Classroom Realtime</span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900">Hệ thống lớp học realtime</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Trải nghiệm giảng dạy và phản hồi học sinh realtime với giao diện nhẹ nhàng trắng và xanh dương.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/login" className="inline-flex items-center justify-center rounded-2xl bg-sky-500 px-6 py-3 text-base font-semibold text-white transition hover:bg-sky-600">
              Login
            </Link>
            <Link href="/teacher" className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
              Màn hình giáo viên
            </Link>
            <Link href="/session/demo" className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
              Màn hình học sinh
            </Link>
          </div>
          <div className="mt-8 text-sm text-slate-500">
            <p>Teacher: <span className="font-medium text-slate-800">/teacher</span></p>
            <p>Student: <span className="font-medium text-slate-800">/session/demo</span></p>
          </div>
        </main>
      </div>
    </div>
  )
}

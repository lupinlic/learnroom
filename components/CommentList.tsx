"use client"
import React from 'react'

export default function CommentList({ comments }: { comments: any[] }) {
  if (!comments || comments.length === 0) return <div className="rounded-3xl bg-sky-50 px-4 py-6 text-slate-500">Chưa có bình luận nào.</div>
  return (
    <ul className="space-y-4">
      {comments.map(c => (
        <li key={c.id} className="rounded-3xl bg-slate-50 p-4 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center justify-between gap-4 text-sm text-slate-500">
            <span className="font-semibold text-slate-900">{c.name}</span>
            <span>{new Date(c.ts).toLocaleTimeString()}</span>
          </div>
          <p className="mt-2 text-slate-700">{c.text}</p>
        </li>
      ))}
    </ul>
  )
}

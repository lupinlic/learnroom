"use client"
import React from 'react'

export default function PopupComments({ comments }: { comments: any[] }) {
  if (!comments || comments.length === 0) return null

  return (
    <div className="absolute left-4 bottom-4 z-50 flex flex-col gap-3">
      {comments.map((comment, index) => (
        <div
          key={comment.id}
          className="bg-white/95 text-slate-900 border border-slate-200 p-3 rounded-3xl shadow-[0_24px_60px_rgba(15,23,42,0.12)] backdrop-blur-sm max-w-xs"
          style={{ animation: 'slideComment 10s ease forwards', animationDelay: `${index * 0.15}s` }}
        >
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">{comment.name}</div>
          <div className="mt-1 text-sm text-slate-700">{comment.text}</div>
        </div>
      ))}
    </div>
  )
}

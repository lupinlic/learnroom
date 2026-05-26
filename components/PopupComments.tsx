"use client"
import React from 'react'

export default function PopupComments({ comment }: { comment: any | null }) {
  if (!comment) return null

  return (
    <div
      key={comment.id}
      className="absolute left-4 z-50"
      style={{ animation: 'slideComment 10s ease forwards' }}
    >
      <div className="bg-white/90 text-slate-900 border border-sky-100 p-4 rounded-3xl shadow-[0_24px_60px_rgba(15,23,42,0.12)] max-w-xs backdrop-blur-sm">
        <div className="font-semibold text-sky-800">{comment.name}</div>
        <div className="mt-2 text-slate-700">{comment.text}</div>
      </div>
    </div>
  )
}

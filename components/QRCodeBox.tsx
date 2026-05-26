"use client"
import React from 'react'

export default function QRCodeBox({ sessionId }: { sessionId: string }) {
  const url = `${typeof window !== 'undefined' ? window.location.origin : ''}/session/${sessionId}`
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(url)}`

  return (
    <div className="mt-3 flex items-center gap-3">
      <img src={qrSrc} alt="QR code for session" className="h-36 w-36 rounded-2xl border border-slate-200 bg-white" />
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Học sinh quét</p>
      </div>
    </div>
  )
}

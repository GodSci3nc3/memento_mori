import React from 'react'

export default function Header() {
  return (
    <header className="w-full border-b border-ink-100 bg-parchment-100">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-baseline gap-4">
          <h1 className="text-[13px] font-medium tracking-[0.25em] text-ink-800 uppercase">
            Memento Mori
          </h1>
          <span className="hidden sm:block text-[11px] tracking-[0.15em] text-ink-300 uppercase font-light">
            Remember that you will die
          </span>
        </div>

        <div className="text-[11px] text-ink-300 tracking-widest font-light uppercase">
          {new Date().getFullYear()}
        </div>
      </div>
    </header>
  )
}

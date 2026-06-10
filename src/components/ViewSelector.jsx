import React from 'react'

const VIEWS = [
  { id: 'weeks', label: 'Weeks' },
  { id: 'years', label: 'Years' },
  { id: 'days', label: 'Days' },
]

export default function ViewSelector({ activeView, setActiveView }) {
  return (
    <div className="flex items-center gap-0 border border-ink-200">
      {VIEWS.map((v) => (
        <button
          key={v.id}
          onClick={() => setActiveView(v.id)}
          className={`
            px-4 py-2 text-[11px] tracking-[0.15em] uppercase font-medium
            transition-colors duration-150
            ${
              activeView === v.id
                ? 'bg-ink-800 text-parchment-100'
                : 'text-ink-500 hover:text-ink-800 hover:bg-parchment-200'
            }
          `}
        >
          {v.label}
        </button>
      ))}
    </div>
  )
}

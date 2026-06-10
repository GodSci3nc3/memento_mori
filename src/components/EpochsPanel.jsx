import React, { useState } from 'react'
import { Plus, Trash2, ChevronDown } from 'lucide-react'
import { EPOCH_COLORS, generateEpochId } from '../utils/epochs'

// Solid display color from the rgba string
function solidColor(rgba) {
  return rgba.replace(/rgba?\(([^)]+)\)/, (_, inner) => {
    const parts = inner.split(',').map((s) => s.trim())
    return `rgba(${parts[0]},${parts[1]},${parts[2]},0.75)`
  })
}

function EpochCard({ epoch, lifeExpectancy, onUpdate, onRemove }) {
  const [editing, setEditing] = useState(false)

  return (
    <div
      className="relative flex flex-col gap-3 p-4 border border-ink-100"
      style={{ borderLeft: `3px solid ${solidColor(epoch.color)}` }}
    >
      {/* Label row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: solidColor(epoch.color) }}
          />
          {editing ? (
            <input
              autoFocus
              type="text"
              value={epoch.label}
              onChange={(e) => onUpdate({ ...epoch, label: e.target.value })}
              onBlur={() => setEditing(false)}
              onKeyDown={(e) => e.key === 'Enter' && setEditing(false)}
              maxLength={28}
              className="
                bg-transparent text-[13px] text-ink-800 font-medium
                border-b border-ink-400 focus:outline-none w-full
              "
            />
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="text-[13px] text-ink-800 font-medium hover:text-ink-600 transition-colors text-left truncate"
            >
              {epoch.label}
            </button>
          )}
        </div>
        <button
          onClick={() => onRemove(epoch.id)}
          className="text-ink-300 hover:text-ink-600 transition-colors flex-shrink-0 mt-0.5"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* Year range */}
      <div className="flex items-center gap-2">
        <span className="text-[10px] text-ink-400 tracking-wide uppercase">Ages</span>
        <div className="flex items-center gap-1.5">
          <input
            type="number"
            value={epoch.startYear}
            min={0}
            max={epoch.endYear - 1}
            onChange={(e) => {
              const v = parseInt(e.target.value, 10)
              if (!isNaN(v) && v >= 0 && v < epoch.endYear) onUpdate({ ...epoch, startYear: v })
            }}
            className="
              w-12 bg-parchment-200 text-[12px] text-ink-700 font-light
              border border-ink-200 px-2 py-1 text-center
              focus:outline-none focus:border-ink-500
              [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none
            "
          />
          <span className="text-[11px] text-ink-300">to</span>
          <input
            type="number"
            value={epoch.endYear}
            min={epoch.startYear + 1}
            max={lifeExpectancy}
            onChange={(e) => {
              const v = parseInt(e.target.value, 10)
              if (!isNaN(v) && v > epoch.startYear && v <= lifeExpectancy)
                onUpdate({ ...epoch, endYear: v })
            }}
            className="
              w-12 bg-parchment-200 text-[12px] text-ink-700 font-light
              border border-ink-200 px-2 py-1 text-center
              focus:outline-none focus:border-ink-500
              [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none
            "
          />
        </div>
        <span className="text-[11px] text-ink-400 font-light">
          ({epoch.endYear - epoch.startYear} yr{epoch.endYear - epoch.startYear !== 1 ? 's' : ''})
        </span>
      </div>
    </div>
  )
}

export default function EpochsPanel({ epochs, setEpochs, lifeExpectancy }) {
  const addEpoch = () => {
    const colorIndex = epochs.length % EPOCH_COLORS.length
    setEpochs([
      ...epochs,
      {
        id: generateEpochId(),
        label: 'New Epoch',
        startYear: 0,
        endYear: 10,
        color: EPOCH_COLORS[colorIndex],
      },
    ])
  }

  const updateEpoch = (updated) => {
    setEpochs(epochs.map((e) => (e.id === updated.id ? updated : e)))
  }

  const removeEpoch = (id) => {
    setEpochs(epochs.filter((e) => e.id !== id))
  }

  return (
    <section className="mt-16 pt-10 border-t border-ink-100">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="text-[11px] tracking-[0.2em] text-ink-400 uppercase font-medium mb-1">
            Life Epochs
          </h2>
          <p className="text-[12px] text-ink-500 font-light leading-relaxed max-w-md">
            Define the chapters of your life. Each epoch appears as a color layer on the map,
            making the space each era consumed immediately visible.
          </p>
        </div>
        <button
          onClick={addEpoch}
          className="
            flex items-center gap-1.5 text-[11px] tracking-wide font-medium
            text-ink-500 hover:text-ink-900
            border border-ink-200 hover:border-ink-500
            px-3 py-2 transition-colors duration-150 flex-shrink-0
          "
        >
          <Plus size={12} />
          Add epoch
        </button>
      </div>

      {epochs.length === 0 ? (
        <p className="text-[12px] text-ink-300 font-light italic py-4">
          No epochs defined. Add one to begin marking the chapters of your life.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {epochs.map((ep) => (
            <EpochCard
              key={ep.id}
              epoch={ep}
              lifeExpectancy={lifeExpectancy}
              onUpdate={updateEpoch}
              onRemove={removeEpoch}
            />
          ))}
        </div>
      )}
    </section>
  )
}

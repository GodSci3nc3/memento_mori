import React, { useState } from 'react'
import { Plus, Trash2, X } from 'lucide-react'
import { EPOCH_COLORS, generateEpochId } from '../utils/epochs'

function EpochRow({ epoch, lifeExpectancy, onUpdate, onRemove }) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-ink-100 last:border-0">
      <div
        className="w-3 h-3 rounded-full flex-shrink-0 border border-ink-200"
        style={{ backgroundColor: epoch.color.replace('0.18', '0.6') }}
      />
      <input
        type="text"
        value={epoch.label}
        onChange={(e) => onUpdate({ ...epoch, label: e.target.value })}
        maxLength={24}
        className="
          bg-transparent text-[12px] text-ink-700 font-light
          border-b border-transparent focus:border-ink-300
          focus:outline-none flex-1 min-w-0
          transition-colors duration-100
        "
        placeholder="Epoch name"
      />
      <div className="flex items-center gap-1.5 flex-shrink-0">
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
            w-10 bg-transparent text-[11px] text-ink-500 font-light
            border border-ink-200 px-1.5 py-1
            focus:outline-none focus:border-ink-500
            [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none
          "
        />
        <span className="text-[10px] text-ink-300">—</span>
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
            w-10 bg-transparent text-[11px] text-ink-500 font-light
            border border-ink-200 px-1.5 py-1
            focus:outline-none focus:border-ink-500
            [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none
          "
        />
      </div>
      <button
        onClick={() => onRemove(epoch.id)}
        className="text-ink-300 hover:text-ink-600 transition-colors duration-100 flex-shrink-0"
      >
        <Trash2 size={12} />
      </button>
    </div>
  )
}

export default function EpochsPanel({ epochs, setEpochs, lifeExpectancy }) {
  const [open, setOpen] = useState(false)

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
    <div className="border-t border-ink-100">
      <button
        onClick={() => setOpen((v) => !v)}
        className="
          w-full flex items-center justify-between py-4
          text-[11px] tracking-[0.18em] text-ink-400 uppercase font-medium
          hover:text-ink-700 transition-colors duration-150
        "
      >
        <span>Life Epochs</span>
        <span className="text-[10px] text-ink-300">
          {open ? 'Close' : `${epochs.length} epoch${epochs.length !== 1 ? 's' : ''} configured`}
        </span>
      </button>

      {open && (
        <div className="pb-5">
          <p className="text-[11px] text-ink-400 font-light mb-4 leading-relaxed">
            Mark periods of your life to see how much of the map each era consumed. 
            Blocks appear as subtle color layers on the grid.
          </p>

          {epochs.length === 0 && (
            <p className="text-[11px] text-ink-300 italic mb-4">No epochs defined.</p>
          )}

          <div className="mb-3">
            {epochs.map((ep) => (
              <EpochRow
                key={ep.id}
                epoch={ep}
                lifeExpectancy={lifeExpectancy}
                onUpdate={updateEpoch}
                onRemove={removeEpoch}
              />
            ))}
          </div>

          <button
            onClick={addEpoch}
            className="
              flex items-center gap-2 text-[11px] text-ink-500
              hover:text-ink-800 transition-colors duration-150
              font-medium tracking-wide
            "
          >
            <Plus size={12} />
            Add epoch
          </button>
        </div>
      )}
    </div>
  )
}

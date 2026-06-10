import React, { useMemo, useState } from 'react'

const DOT_SIZE = 18

function YearDot({ yearIndex, yearsLivedFloor, currentYearIndex, label }) {
  const [hovered, setHovered] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const isLived = yearIndex < yearsLivedFloor
  const isPresent = yearIndex === currentYearIndex

  let className = 'dot-base '
  if (isPresent) className += 'dot-present'
  else if (isLived) className += 'dot-lived'
  else className += 'dot-remaining'

  return (
    <>
      <div
        className={className}
        style={{ width: DOT_SIZE, height: DOT_SIZE, flexShrink: 0 }}
        onMouseEnter={(e) => { setHovered(true); setPos({ x: e.clientX, y: e.clientY }) }}
        onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
        onMouseLeave={() => setHovered(false)}
      />
      {hovered && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{ left: pos.x + 12, top: pos.y - 32 }}
        >
          <div className="bg-ink-900 text-parchment-100 text-[10px] font-light tracking-wide px-2.5 py-1.5 whitespace-nowrap shadow-lg">
            {label}
          </div>
        </div>
      )}
    </>
  )
}

export default function YearsGrid({ stats, epochs, lifeExpectancy }) {
  const { yearsLived, currentYearIndex } = stats
  const yearsLivedFloor = Math.floor(yearsLived)

  const epochMap = useMemo(() => {
    const map = {}
    epochs.forEach((ep) => {
      for (let y = ep.startYear; y < ep.endYear; y++) {
        map[y] = ep
      }
    })
    return map
  }, [epochs])

  const COLS = 10
  const rows = useMemo(() => {
    const r = []
    for (let i = 0; i < lifeExpectancy; i += COLS) {
      r.push(Array.from({ length: Math.min(COLS, lifeExpectancy - i) }, (_, j) => i + j))
    }
    return r
  }, [lifeExpectancy])

  return (
    <div className="flex flex-col gap-1">
      {rows.map((rowYears, rowIdx) => (
        <div key={rowIdx} className="flex items-center gap-1.5">
          <span className="text-[9px] text-ink-300 font-light w-8 text-right flex-shrink-0 tabular-nums">
            {rowYears[0]}
          </span>
          <div className="flex gap-1.5 flex-wrap">
            {rowYears.map((y) => {
              const ep = epochMap[y]
              return (
                <div
                  key={y}
                  style={ep ? { backgroundColor: ep.color, borderRadius: '50%' } : {}}
                >
                  <YearDot
                    yearIndex={y}
                    yearsLivedFloor={yearsLivedFloor}
                    currentYearIndex={currentYearIndex}
                    label={`Year ${y + 1}`}
                  />
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

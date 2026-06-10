import React, { useMemo, useCallback, useState } from 'react'
import { WEEKS_PER_YEAR } from '../utils/dateCalc'

const DOT_SIZE = 8   // px, including gap
const DOT_RADIUS = 5 // rendered dot diameter

function WeekDot({ index, weeksLived, currentWeekIndex, label }) {
  const [hovered, setHovered] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const isLived = index < weeksLived
  const isPresent = index === currentWeekIndex

  let className = 'dot-base '
  if (isPresent) className += 'dot-present'
  else if (isLived) className += 'dot-lived'
  else className += 'dot-remaining'

  return (
    <>
      <div
        className={className}
        style={{ width: DOT_RADIUS, height: DOT_RADIUS, flexShrink: 0 }}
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

export default function WeeksGrid({ stats, epochs, lifeExpectancy }) {
  const { totalWeeks, weeksLived, currentYearIndex, currentWeekInYear } = stats
  const currentWeekIndex = currentYearIndex * WEEKS_PER_YEAR + currentWeekInYear

  // Build epoch map: yearIndex -> epoch
  const epochMap = useMemo(() => {
    const map = {}
    epochs.forEach((ep) => {
      for (let y = ep.startYear; y < ep.endYear; y++) {
        map[y] = ep
      }
    })
    return map
  }, [epochs])

  const rows = useMemo(() => {
    const result = []
    for (let year = 0; year < lifeExpectancy; year++) {
      const weekIndices = []
      for (let w = 0; w < WEEKS_PER_YEAR; w++) {
        const globalIndex = year * WEEKS_PER_YEAR + w
        if (globalIndex <= totalWeeks) {
          weekIndices.push(globalIndex)
        }
      }
      result.push({ year, weekIndices, epoch: epochMap[year] })
    }
    return result
  }, [lifeExpectancy, totalWeeks, epochMap])

  return (
    <div className="overflow-x-auto">
      <div
        style={{
          display: 'grid',
          gridTemplateRows: `repeat(${lifeExpectancy}, auto)`,
          gap: '2px',
          minWidth: WEEKS_PER_YEAR * (DOT_SIZE + 1) + 'px',
        }}
      >
        {rows.map(({ year, weekIndices, epoch }) => (
          <div
            key={year}
            className="relative flex items-center gap-[2px]"
            style={
              epoch
                ? { backgroundColor: epoch.color, paddingLeft: 2, paddingRight: 2 }
                : {}
            }
          >
            {weekIndices.map((globalIndex) => {
              const weekNum = (globalIndex % WEEKS_PER_YEAR) + 1
              return (
                <WeekDot
                  key={globalIndex}
                  index={globalIndex}
                  weeksLived={weeksLived}
                  currentWeekIndex={currentWeekIndex}
                  label={`Year ${year + 1}, Week ${weekNum}`}
                />
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

import React, { useMemo, useRef, useEffect, useState, useCallback } from 'react'
import { WEEKS_PER_YEAR } from '../utils/dateCalc'

// For ~29,200 days we use a canvas-based density map for performance,
// with a hover overlay that computes the hovered day from mouse position.

const CELL = 3    // px per day cell
const GAP = 1     // px gap
const STEP = CELL + GAP
const DAYS_PER_ROW = 365  // one year per row

export default function DaysGrid({ stats, lifeExpectancy }) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const [tooltip, setTooltip] = useState(null)

  const { totalDays, daysLived, currentYearIndex, currentDayInYear } = stats
  const currentDayIndex = currentYearIndex * 365 + currentDayInYear

  const ROWS = lifeExpectancy
  const COLS = DAYS_PER_ROW
  const W = COLS * STEP
  const H = ROWS * STEP

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, W, H)

    const COLOR_LIVED = '#3d3d3d'
    const COLOR_REMAINING = '#d4d4d4'
    const COLOR_PRESENT = '#1a1a1a'

    for (let year = 0; year < ROWS; year++) {
      for (let day = 0; day < COLS; day++) {
        const globalDay = year * 365 + day
        if (globalDay > totalDays) break

        const x = day * STEP
        const y = year * STEP

        if (globalDay === currentDayIndex) {
          ctx.fillStyle = COLOR_PRESENT
        } else if (globalDay < daysLived) {
          ctx.fillStyle = COLOR_LIVED
        } else {
          ctx.fillStyle = COLOR_REMAINING
        }

        ctx.beginPath()
        ctx.arc(x + CELL / 2, y + CELL / 2, CELL / 2, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }, [W, H, ROWS, COLS, totalDays, daysLived, currentDayIndex])

  useEffect(() => {
    draw()
  }, [draw])

  // Pulse animation for present day
  useEffect(() => {
    let animFrame
    let opacity = 1
    let dir = -1
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const animate = () => {
      opacity += dir * 0.015
      if (opacity <= 0.35) dir = 1
      if (opacity >= 1) dir = -1

      draw()

      // Re-draw present dot with pulsing opacity
      const year = currentYearIndex
      const day = currentDayInYear
      const x = day * STEP
      const y = year * STEP
      ctx.globalAlpha = opacity
      ctx.fillStyle = '#1a1a1a'
      ctx.beginPath()
      ctx.arc(x + CELL / 2, y + CELL / 2, CELL / 2 + 0.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalAlpha = 1

      animFrame = requestAnimationFrame(animate)
    }
    animFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animFrame)
  }, [draw, currentYearIndex, currentDayInYear])

  const handleMouseMove = useCallback((e) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    const mouseX = (e.clientX - rect.left) * scaleX
    const mouseY = (e.clientY - rect.top) * scaleY

    const col = Math.floor(mouseX / STEP)
    const row = Math.floor(mouseY / STEP)

    if (col >= 0 && col < COLS && row >= 0 && row < ROWS) {
      const globalDay = row * 365 + col
      if (globalDay <= totalDays) {
        const dayOfYear = col + 1
        const year = row + 1
        setTooltip({
          text: `Year ${year}, Day ${dayOfYear}`,
          x: e.clientX,
          y: e.clientY,
        })
        return
      }
    }
    setTooltip(null)
  }, [COLS, ROWS, totalDays])

  const handleMouseLeave = useCallback(() => setTooltip(null), [])

  return (
    <div ref={containerRef} className="relative overflow-x-auto">
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        style={{
          width: Math.min(W, 730),
          height: 'auto',
          display: 'block',
          cursor: 'crosshair',
          imageRendering: 'pixelated',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      />
      {tooltip && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{ left: tooltip.x + 12, top: tooltip.y - 32 }}
        >
          <div className="bg-ink-900 text-parchment-100 text-[10px] font-light tracking-wide px-2.5 py-1.5 whitespace-nowrap shadow-lg">
            {tooltip.text}
          </div>
        </div>
      )}
      <p className="mt-3 text-[10px] text-ink-300 tracking-wide">
        Each dot is one day. Rows are years. Hover to inspect.
      </p>
    </div>
  )
}

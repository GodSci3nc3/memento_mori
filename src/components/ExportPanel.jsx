import React, { useState, useCallback } from 'react'
import { Download, FileImage } from 'lucide-react'
import { WEEKS_PER_YEAR, formatNumber } from '../utils/dateCalc'

// ─── Canvas drawing constants ────────────────────────────────────────────────

const COLORS = {
  bg:        '#faf8f5',
  lived:     '#2c2c2c',
  remaining: '#d4d4d4',
  present:   '#1a1a1a',
  accent:    '#3d3d3d',
  labelDark: '#2c2c2c',
  labelMid:  '#6b6b6b',
  labelLight:'#a0a0a0',
  border:    '#e8e0d5',
  progressBg:'#ebebeb',
}

// Draw text with a specified font on the canvas ctx
function text(ctx, str, x, y, font, color, align = 'left') {
  ctx.font = font
  ctx.fillStyle = color
  ctx.textAlign = align
  ctx.fillText(str, x, y)
}

// Draw a filled circle
function dot(ctx, x, y, r, color) {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
}

function buildCanvas({ stats, view, lifeExpectancy, dob, epochs }) {
  const {
    weeksLived, daysLived, yearsLived,
    weeksRemaining, daysRemaining, yearsRemaining,
    totalWeeks, totalDays, totalYears,
    percentLived,
    currentYearIndex, currentWeekInYear, currentDayInYear,
  } = stats

  // ── Layout constants per view ─────────────────────────────────────────────
  const MARGIN = 72
  const HEADER_H = 160  // logo + title block
  const STATS_H = 110   // stats strip
  const LEGEND_H = 40
  const FOOTER_H = 56

  let dotR, cols, rows, gapX, gapY, gridW, gridH

  if (view === 'weeks') {
    dotR  = 4
    cols  = WEEKS_PER_YEAR   // 52
    rows  = lifeExpectancy
    gapX  = 1.5
    gapY  = 1.5
    const cellW = dotR * 2 + gapX
    const cellH = dotR * 2 + gapY
    gridW = cols * cellW - gapX
    gridH = rows * cellH - gapY
  } else if (view === 'years') {
    dotR  = 9
    cols  = 10
    rows  = Math.ceil(lifeExpectancy / cols)
    gapX  = 8
    gapY  = 8
    const cellW = dotR * 2 + gapX
    const cellH = dotR * 2 + gapY
    gridW = cols * cellW - gapX
    gridH = rows * cellH - gapY
  } else {
    // days
    dotR  = 1.5
    cols  = 365
    rows  = lifeExpectancy
    gapX  = 1
    gapY  = 1
    const cellW = dotR * 2 + gapX
    const cellH = dotR * 2 + gapY
    gridW = cols * cellW - gapX
    gridH = rows * cellH - gapY
  }

  const canvasW = Math.max(gridW + MARGIN * 2, 860)
  const canvasH = HEADER_H + STATS_H + LEGEND_H + gridH + FOOTER_H + MARGIN * 2

  const canvas = document.createElement('canvas')
  // 2x for retina
  const scale = 2
  canvas.width  = canvasW * scale
  canvas.height = canvasH * scale
  canvas.style.width  = canvasW + 'px'
  canvas.style.height = canvasH + 'px'

  const ctx = canvas.getContext('2d')
  ctx.scale(scale, scale)

  // ── Background ────────────────────────────────────────────────────────────
  ctx.fillStyle = COLORS.bg
  ctx.fillRect(0, 0, canvasW, canvasH)

  let curY = MARGIN

  // ── Header ────────────────────────────────────────────────────────────────
  // Monogram circle
  dot(ctx, MARGIN, curY + 14, 7, COLORS.labelDark)
  // Title
  text(ctx, 'MEMENTO MORI', MARGIN + 20, curY + 18,
    '500 11px/1 Inter, system-ui, sans-serif', COLORS.labelDark)

  curY += 44

  // Large headline
  const viewLabel = view === 'weeks' ? 'Life in Weeks' : view === 'years' ? 'Life in Years' : 'Life in Days'
  text(ctx, viewLabel, MARGIN, curY,
    '300 38px/1 Inter, system-ui, sans-serif', COLORS.labelDark)
  curY += 16

  // Sub-line
  const birthStr = dob ? new Date(dob.replace(/-/g,'/')).toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' }) : ''
  text(ctx, `Born ${birthStr}  ·  ${lifeExpectancy}-year expectancy`, MARGIN, curY + 18,
    '300 13px/1 Inter, system-ui, sans-serif', COLORS.labelMid)
  curY += 52

  // Divider
  ctx.strokeStyle = COLORS.border
  ctx.lineWidth = 0.75
  ctx.beginPath()
  ctx.moveTo(MARGIN, curY)
  ctx.lineTo(canvasW - MARGIN, curY)
  ctx.stroke()
  curY += 28

  // ── Stats strip ───────────────────────────────────────────────────────────
  const statCols = [
    { label: 'YEARS LIVED',      value: yearsLived.toFixed(1),          sub: `${formatNumber(weeksLived)} weeks` },
    { label: 'DAYS LIVED',       value: formatNumber(daysLived),         sub: `of ${formatNumber(totalDays)} total` },
    { label: 'YEARS REMAINING',  value: yearsRemaining.toFixed(1),       sub: `${formatNumber(weeksRemaining)} weeks left` },
    { label: 'DAYS REMAINING',   value: formatNumber(daysRemaining),     sub: `${percentLived}% elapsed` },
  ]

  const statColW = (canvasW - MARGIN * 2) / statCols.length
  statCols.forEach(({ label, value, sub }, i) => {
    const sx = MARGIN + i * statColW
    text(ctx, label, sx, curY,
      '500 9px/1 Inter, system-ui, sans-serif', COLORS.labelLight)
    text(ctx, value, sx, curY + 28,
      '300 26px/1 Inter, system-ui, sans-serif',
      i >= 2 ? COLORS.labelDark : COLORS.accent)
    text(ctx, sub, sx, curY + 50,
      '300 11px/1 Inter, system-ui, sans-serif', COLORS.labelLight)
  })
  curY += STATS_H - 14

  // Progress bar
  const barW = canvasW - MARGIN * 2
  ctx.fillStyle = COLORS.progressBg
  ctx.fillRect(MARGIN, curY, barW, 2)
  ctx.fillStyle = COLORS.accent
  ctx.fillRect(MARGIN, curY, barW * (percentLived / 100), 2)
  // cursor dot
  const dotX = MARGIN + barW * (percentLived / 100)
  dot(ctx, dotX, curY + 1, 3.5, COLORS.labelDark)
  curY += 22

  // Divider
  ctx.strokeStyle = COLORS.border
  ctx.lineWidth = 0.75
  ctx.beginPath()
  ctx.moveTo(MARGIN, curY)
  ctx.lineTo(canvasW - MARGIN, curY)
  ctx.stroke()
  curY += 18

  // ── Legend ────────────────────────────────────────────────────────────────
  const legendItems = [
    { color: COLORS.lived,     label: 'Time lived' },
    { color: COLORS.remaining, label: 'Time remaining' },
    { color: COLORS.present,   label: 'Present moment' },
  ]
  let lx = MARGIN
  legendItems.forEach(({ color, label }) => {
    dot(ctx, lx + 5, curY + 5, 5, color)
    text(ctx, label, lx + 16, curY + 9,
      '300 11px/1 Inter, system-ui, sans-serif', COLORS.labelMid)
    lx += 140
  })
  curY += LEGEND_H

  // ── Epoch background strips (weeks + years views) ─────────────────────────
  if ((view === 'weeks' || view === 'years') && epochs && epochs.length > 0) {
    const epochMap = {}
    epochs.forEach((ep) => {
      for (let y = ep.startYear; y < ep.endYear; y++) epochMap[y] = ep
    })
    if (view === 'weeks') {
      const cellH = dotR * 2 + gapY
      for (let year = 0; year < lifeExpectancy; year++) {
        const ep = epochMap[year]
        if (!ep) continue
        const ey = curY + year * cellH
        ctx.fillStyle = ep.color
        ctx.fillRect(MARGIN, ey, gridW, cellH - gapY)
      }
    } else if (view === 'years') {
      const cellW = dotR * 2 + gapX
      const cellH = dotR * 2 + gapY
      for (let year = 0; year < lifeExpectancy; year++) {
        const ep = epochMap[year]
        if (!ep) continue
        const col = year % cols
        const row = Math.floor(year / cols)
        const ex = MARGIN + col * cellW
        const ey = curY + row * cellH
        ctx.fillStyle = ep.color
        ctx.fillRect(ex, ey, cellW, cellH)
      }
    }
  }

  // ── Grid dots ─────────────────────────────────────────────────────────────
  const cellW = dotR * 2 + gapX
  const cellH = dotR * 2 + gapY

  if (view === 'weeks') {
    const currentWeekIndex = currentYearIndex * WEEKS_PER_YEAR + currentWeekInYear
    for (let year = 0; year < lifeExpectancy; year++) {
      for (let w = 0; w < WEEKS_PER_YEAR; w++) {
        const gi = year * WEEKS_PER_YEAR + w
        if (gi > totalWeeks) break
        const cx = MARGIN + w * cellW + dotR
        const cy = curY + year * cellH + dotR
        const color = gi === currentWeekIndex ? COLORS.present
          : gi < weeksLived ? COLORS.lived : COLORS.remaining
        dot(ctx, cx, cy, dotR, color)
      }
    }
  } else if (view === 'years') {
    const yearsLivedFloor = Math.floor(yearsLived)
    for (let year = 0; year < lifeExpectancy; year++) {
      const col = year % cols
      const row = Math.floor(year / cols)
      const cx = MARGIN + col * cellW + dotR
      const cy = curY + row * cellH + dotR
      const color = year === currentYearIndex ? COLORS.present
        : year < yearsLivedFloor ? COLORS.lived : COLORS.remaining
      dot(ctx, cx, cy, dotR, color)
    }
  } else {
    // days
    const currentDayIndex = currentYearIndex * 365 + currentDayInYear
    for (let year = 0; year < lifeExpectancy; year++) {
      for (let day = 0; day < 365; day++) {
        const gi = year * 365 + day
        if (gi > totalDays) break
        const cx = MARGIN + day * cellW + dotR
        const cy = curY + year * cellH + dotR
        const color = gi === currentDayIndex ? COLORS.present
          : gi < daysLived ? COLORS.lived : COLORS.remaining
        dot(ctx, cx, cy, dotR, color)
      }
    }
  }

  curY += gridH + 28

  // ── Epoch legend below grid ───────────────────────────────────────────────
  if (epochs && epochs.length > 0) {
    let ex = MARGIN
    epochs.forEach((ep) => {
      const sc = ep.color.replace(/rgba?\(([^)]+)\)/, (_, inner) => {
        const p = inner.split(',').map(s => s.trim())
        return `rgba(${p[0]},${p[1]},${p[2]},0.75)`
      })
      dot(ctx, ex + 5, curY + 5, 5, sc)
      text(ctx, ep.label, ex + 15, curY + 9,
        '300 10px/1 Inter, system-ui, sans-serif', COLORS.labelMid)
      text(ctx, `${ep.startYear}–${ep.endYear}`, ex + 15, curY + 21,
        '300 9px/1 Inter, system-ui, sans-serif', COLORS.labelLight)
      ex += 120
      if (ex + 120 > canvasW - MARGIN) { ex = MARGIN; curY += 32 }
    })
    curY += 20
  }

  // ── Footer ───────────────────────────────────────────────────────────────
  const footerY = canvasH - MARGIN + 4
  ctx.strokeStyle = COLORS.border
  ctx.lineWidth = 0.75
  ctx.beginPath()
  ctx.moveTo(MARGIN, footerY - 14)
  ctx.lineTo(canvasW - MARGIN, footerY - 14)
  ctx.stroke()

  text(ctx, 'MEMENTO MORI', MARGIN, footerY + 6,
    '500 9px/1 Inter, system-ui, sans-serif', COLORS.labelLight)
  text(ctx,
    `Generated ${new Date().toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' })}`,
    canvasW - MARGIN, footerY + 6,
    '300 9px/1 Inter, system-ui, sans-serif', COLORS.labelLight, 'right')

  return canvas
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function ExportPanel({ stats, view, lifeExpectancy, dob, epochs }) {
  const [exporting, setExporting] = useState(false)

  const handleExport = useCallback(
    async (format) => {
      if (!stats) return
      setExporting(true)

      // Defer to next frame so the spinner renders
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))

      try {
        const canvas = buildCanvas({ stats, view, lifeExpectancy, dob, epochs })

        if (format === 'png') {
          const url = canvas.toDataURL('image/png')
          const a = document.createElement('a')
          a.href = url
          a.download = `memento-mori-${view}-${new Date().toISOString().slice(0, 10)}.png`
          a.click()
        } else if (format === 'pdf') {
          // PDF via print: inject canvas into a hidden print-only container
          const url = canvas.toDataURL('image/png')
          const printContainer = document.getElementById('mm-print-container')
          if (printContainer) {
            const img = printContainer.querySelector('img')
            if (img) {
              img.src = url
              img.style.width = '100%'
              img.style.height = 'auto'
            }
          }
          window.print()
        }
      } catch (err) {
        console.error('Export error:', err)
      } finally {
        setExporting(false)
      }
    },
    [stats, view, lifeExpectancy, dob, epochs]
  )

  if (!stats) return null

  return (
    <div className="flex items-center gap-3">
      <span className="text-[10px] tracking-[0.15em] text-ink-300 uppercase hidden sm:block">
        Export
      </span>
      <button
        onClick={() => handleExport('png')}
        disabled={exporting}
        className="
          flex items-center gap-1.5
          text-[11px] tracking-wide font-medium
          text-ink-500 hover:text-ink-900
          border border-ink-200 hover:border-ink-500
          px-3 py-2 transition-colors duration-150
          disabled:opacity-40 disabled:cursor-not-allowed
        "
      >
        <FileImage size={12} />
        {exporting ? 'Rendering...' : 'PNG'}
      </button>
      <button
        onClick={() => handleExport('pdf')}
        disabled={exporting}
        className="
          flex items-center gap-1.5
          text-[11px] tracking-wide font-medium
          text-ink-500 hover:text-ink-900
          border border-ink-200 hover:border-ink-500
          px-3 py-2 transition-colors duration-150
          disabled:opacity-40 disabled:cursor-not-allowed
        "
      >
        <Download size={12} />
        {exporting ? 'Rendering...' : 'PDF'}
      </button>
    </div>
  )
}

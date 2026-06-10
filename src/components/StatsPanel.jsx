import React from 'react'
import { formatNumber } from '../utils/dateCalc'

function StatBlock({ label, primary, secondary, highlight = false }) {
  return (
    <div className={`flex flex-col gap-1 ${highlight ? '' : ''}`}>
      <span className="text-[10px] tracking-[0.2em] text-ink-400 uppercase font-medium">
        {label}
      </span>
      <span
        className={`font-light leading-none ${
          highlight
            ? 'text-[28px] sm:text-[32px] text-ink-900 tracking-tight'
            : 'text-[22px] text-ink-700 tracking-tight'
        }`}
      >
        {primary}
      </span>
      {secondary && (
        <span className="text-[11px] text-ink-400 font-light mt-0.5">{secondary}</span>
      )}
    </div>
  )
}

function ProgressBar({ percent }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-[10px] tracking-[0.2em] text-ink-400 uppercase font-medium">
          Life Progress
        </span>
        <span className="text-[12px] text-ink-600 font-light tabular-nums">{percent}%</span>
      </div>
      <div className="h-px bg-ink-100 w-full relative overflow-visible">
        <div
          className="absolute top-0 left-0 h-px bg-ink-700 transition-all duration-700"
          style={{ width: `${Math.min(100, percent)}%` }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-ink-800 transition-all duration-700"
          style={{ left: `calc(${Math.min(100, percent)}% - 3px)` }}
        />
      </div>
    </div>
  )
}

export default function StatsPanel({ stats }) {
  if (!stats) {
    return (
      <div className="py-8 text-center">
        <p className="text-[12px] tracking-[0.15em] text-ink-300 uppercase">
          Enter your date of birth to begin.
        </p>
      </div>
    )
  }

  const {
    daysLived, weeksLived, yearsLived,
    daysRemaining, weeksRemaining, yearsRemaining,
    percentLived,
  } = stats

  return (
    <div className="flex flex-col gap-8">
      {/* Progress bar */}
      <ProgressBar percent={percentLived} />

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6">
        <StatBlock
          label="Years lived"
          primary={yearsLived.toFixed(1)}
          secondary={`${formatNumber(weeksLived)} weeks`}
        />
        <StatBlock
          label="Days lived"
          primary={formatNumber(daysLived)}
          secondary={`${formatNumber(weeksLived)} weeks`}
        />
        <StatBlock
          label="Years remaining"
          primary={yearsRemaining.toFixed(1)}
          secondary={`${formatNumber(weeksRemaining)} weeks left`}
          highlight
        />
        <StatBlock
          label="Days remaining"
          primary={formatNumber(daysRemaining)}
          secondary={`${formatNumber(weeksRemaining)} weeks`}
          highlight
        />
      </div>
    </div>
  )
}

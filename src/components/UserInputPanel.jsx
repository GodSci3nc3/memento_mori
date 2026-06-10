import React from 'react'

export default function UserInputPanel({ dob, setDob, lifeExpectancy, setLifeExpectancy }) {
  const maxDate = new Date().toISOString().split('T')[0]
  const minDate = '1900-01-01'

  return (
    <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start sm:items-end">
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="dob"
          className="text-[11px] tracking-[0.18em] text-ink-400 uppercase font-medium"
        >
          Date of Birth
        </label>
        <input
          id="dob"
          type="date"
          value={dob}
          min={minDate}
          max={maxDate}
          onChange={(e) => setDob(e.target.value)}
          className="
            bg-transparent border border-ink-200 rounded-none
            text-[13px] text-ink-800 font-light
            px-3 py-2.5
            focus:outline-none focus:border-ink-600
            transition-colors duration-150
            w-[160px]
          "
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="expectancy"
          className="text-[11px] tracking-[0.18em] text-ink-400 uppercase font-medium"
        >
          Life Expectancy
        </label>
        <div className="flex items-center gap-2">
          <input
            id="expectancy"
            type="number"
            value={lifeExpectancy}
            min={1}
            max={130}
            onChange={(e) => {
              const v = parseInt(e.target.value, 10)
              if (!isNaN(v) && v > 0 && v <= 130) setLifeExpectancy(v)
            }}
            className="
              bg-transparent border border-ink-200 rounded-none
              text-[13px] text-ink-800 font-light
              px-3 py-2.5
              focus:outline-none focus:border-ink-600
              transition-colors duration-150
              w-[80px]
              [appearance:textfield]
              [&::-webkit-inner-spin-button]:appearance-none
              [&::-webkit-outer-spin-button]:appearance-none
            "
          />
          <span className="text-[12px] text-ink-400 font-light">years</span>
        </div>
      </div>
    </div>
  )
}

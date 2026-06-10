import React, { useState, useMemo } from 'react'
import Header from './components/Header'
import UserInputPanel from './components/UserInputPanel'
import StatsPanel from './components/StatsPanel'
import ViewSelector from './components/ViewSelector'
import WeeksGrid from './components/WeeksGrid'
import YearsGrid from './components/YearsGrid'
import DaysGrid from './components/DaysGrid'
import EpochsPanel from './components/EpochsPanel'
import ReflectionsPanel from './components/ReflectionsPanel'
import ExportPanel from './components/ExportPanel'
import { computeStats, parseDateString } from './utils/dateCalc'
import { DEFAULT_EPOCHS } from './utils/epochs'

const STORAGE_KEY_DOB = 'mm_dob'
const STORAGE_KEY_EXP = 'mm_expectancy'
const STORAGE_KEY_EPOCHS = 'mm_epochs'

function getStored(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v !== null ? v : fallback
  } catch {
    return fallback
  }
}

function MapLegend() {
  return (
    <div className="flex items-center gap-5">
      <div className="flex items-center gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-ink-700" />
        <span className="text-[10px] text-ink-400 tracking-wide">Lived</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-ink-200" />
        <span className="text-[10px] text-ink-400 tracking-wide">Remaining</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-ink-900 animate-pulse-slow" />
        <span className="text-[10px] text-ink-400 tracking-wide">Present</span>
      </div>
    </div>
  )
}

export default function App() {
  const [dob, setDobState] = useState(() => getStored(STORAGE_KEY_DOB, ''))
  const [lifeExpectancy, setLifeExpectancyState] = useState(() => {
    const stored = getStored(STORAGE_KEY_EXP, '80')
    return parseInt(stored, 10) || 80
  })
  const [view, setView] = useState('weeks')
  const [epochs, setEpochsState] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_EPOCHS)
      return stored ? JSON.parse(stored) : DEFAULT_EPOCHS
    } catch {
      return DEFAULT_EPOCHS
    }
  })

  const setDob = (v) => {
    setDobState(v)
    try { localStorage.setItem(STORAGE_KEY_DOB, v) } catch {}
  }

  const setLifeExpectancy = (v) => {
    setLifeExpectancyState(v)
    try { localStorage.setItem(STORAGE_KEY_EXP, String(v)) } catch {}
  }

  const setEpochs = (v) => {
    setEpochsState(v)
    try { localStorage.setItem(STORAGE_KEY_EPOCHS, JSON.stringify(v)) } catch {}
  }

  const stats = useMemo(() => {
    if (!dob) return null
    const birthDate = parseDateString(dob)
    if (!birthDate || isNaN(birthDate.getTime())) return null
    return computeStats(birthDate, lifeExpectancy)
  }, [dob, lifeExpectancy])

  return (
    <>
      {/* Hidden print container for PDF export */}
      <div id="mm-print-container" className="hidden print:block print:p-0 print:m-0">
        <img alt="Memento Mori — Life Map" />
      </div>

      <div className="min-h-screen bg-parchment-100 text-ink-800 print:hidden">
        <Header />

        <main className="max-w-7xl mx-auto px-6 py-12">
          {/* Input section */}
          <section className="mb-14">
            <UserInputPanel
              dob={dob}
              setDob={setDob}
              lifeExpectancy={lifeExpectancy}
              setLifeExpectancy={setLifeExpectancy}
            />
          </section>

          {stats ? (
            <>
              {/* Stats */}
              <section className="mb-14 border-t border-ink-100 pt-10">
                <StatsPanel stats={stats} />
              </section>

              {/* Map */}
              <section>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-t border-ink-100 pt-8">
                  <div>
                    <h2 className="text-[11px] tracking-[0.2em] text-ink-400 uppercase font-medium mb-1">
                      Life Map
                    </h2>
                    <MapLegend />
                  </div>
                  <div className="flex items-center gap-4 flex-wrap">
                    <ExportPanel
                      stats={stats}
                      view={view}
                      lifeExpectancy={lifeExpectancy}
                      dob={dob}
                      epochs={epochs}
                    />
                    <ViewSelector activeView={view} setActiveView={setView} />
                  </div>
                </div>

                <div className="mb-8">
                  {view === 'weeks' && (
                    <WeeksGrid
                      stats={stats}
                      epochs={epochs}
                      lifeExpectancy={lifeExpectancy}
                    />
                  )}
                  {view === 'years' && (
                    <YearsGrid
                      stats={stats}
                      epochs={epochs}
                      lifeExpectancy={lifeExpectancy}
                    />
                  )}
                  {view === 'days' && (
                    <DaysGrid stats={stats} lifeExpectancy={lifeExpectancy} />
                  )}
                </div>

                {/* Epochs — always visible */}
                <EpochsPanel
                  epochs={epochs}
                  setEpochs={setEpochs}
                  lifeExpectancy={lifeExpectancy}
                />
              </section>
            </>
          ) : (
            <div className="border-t border-ink-100 pt-16 pb-32 text-center">
              <p className="text-[13px] text-ink-400 font-light tracking-wide leading-relaxed max-w-sm mx-auto">
                Enter your date of birth above.<br />
                The map will render your life in precise units.
              </p>
              <p className="mt-6 text-[10px] text-ink-300 tracking-[0.2em] uppercase">
                No data leaves your device.
              </p>
            </div>
          )}

          {/* Reflections — always visible */}
          <ReflectionsPanel />

          <footer className="mt-16 pt-8 border-t border-ink-100 flex items-center justify-between">
            <p className="text-[10px] text-ink-300 tracking-[0.18em] uppercase">
              Memento Mori
            </p>
            <p className="text-[10px] text-ink-300 font-light">
              All data stays in your browser. Nothing is stored remotely.
            </p>
          </footer>
        </main>
      </div>
    </>
  )
}

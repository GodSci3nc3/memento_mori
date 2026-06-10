import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const ENTRIES = [
  {
    q: 'Why does looking at this feel uncomfortable?',
    a: 'Because it is working. Most of life is lived in careful avoidance of the one fact that would give it weight. This discomfort is not a flaw in the tool — it is the point of it. Seneca wrote: "Let us prepare our minds as if we had come to the very end of life. Let us postpone nothing."',
  },
  {
    q: 'Is this meant to cause despair or motivation?',
    a: 'Neither, exactly. The Stoics did not use Memento Mori as a threat. They used it as a clarifying lens. When you know the amount is finite, you stop pretending it is unlimited. You stop treating weeks as if they were drafts. There are no drafts.',
  },
  {
    q: 'How should I use this tool practically?',
    a: 'Open it at the start of a month, a quarter, or a year — not daily. Let the map settle. Ask yourself: given the colored circles behind me and the uncolored ones ahead, what am I actually building? What am I waiting for? Then close it and act on the answer.',
  },
  {
    q: 'The weeks I have lived feel abstract. How do I make them real?',
    a: 'Pick one circle you can place precisely — the week you graduated, the week a loved one died, the week you made a decision you still carry. Find it in the grid. That circle is the same size as every other one. That is the point.',
  },
  {
    q: 'What if my life expectancy is inaccurate?',
    a: 'It always is. The number is not a prediction — it is a frame. Change it and watch the map shift. The uncertainty itself is the lesson: you do not know which circle is your last. The Stoics called this the practice of negative visualization — not pessimism, but honest accounting.',
  },
  {
    q: 'Is this based on any philosophical tradition?',
    a: 'Primarily Stoicism, specifically Marcus Aurelius, Seneca, and Epictetus. The phrase "Memento Mori" — remember that you will die — was spoken to Roman generals during triumph parades to prevent hubris. A slave would ride beside the victorious general, repeating the phrase. The purpose was not grief; it was precision.',
  },
  {
    q: 'What should I do with the time I have left?',
    a: 'That question, asked sincerely, is the entire project. Marcus Aurelius offered one answer: "Waste no more time arguing about what a good person should be. Be one." The circles do not care what you choose. But you do. That asymmetry is the only leverage you have.',
  },
]

function Entry({ q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-ink-100 last:border-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="
          w-full flex items-start justify-between py-4 text-left gap-4
          group
        "
      >
        <span className="text-[13px] text-ink-700 font-light leading-snug group-hover:text-ink-900 transition-colors duration-150">
          {q}
        </span>
        <ChevronDown
          size={13}
          className={`flex-shrink-0 mt-0.5 text-ink-400 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <p className="text-[12px] text-ink-500 font-light leading-relaxed pb-4 pr-6">
          {a}
        </p>
      )}
    </div>
  )
}

export default function ReflectionsPanel() {
  const [open, setOpen] = useState(false)

  return (
    <section className="border-t border-ink-100 mt-16">
      <button
        onClick={() => setOpen((v) => !v)}
        className="
          w-full flex items-center justify-between py-5
          text-left
        "
      >
        <h2 className="text-[11px] tracking-[0.2em] text-ink-400 uppercase font-medium">
          Reflections
        </h2>
        <ChevronDown
          size={13}
          className={`text-ink-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="pb-12">
          {ENTRIES.map((entry, i) => (
            <Entry key={i} q={entry.q} a={entry.a} />
          ))}
        </div>
      )}
    </section>
  )
}

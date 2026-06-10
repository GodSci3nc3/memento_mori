import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const ENTRIES = [
  {
    q: 'Why does looking at this feel uncomfortable?',
    a: 'Because it is working. Most of life is lived in careful avoidance of the one fact that would give it weight. This discomfort is not a flaw in the tool — it is the point of it. Seneca wrote: "Let us prepare our minds as if we had come to the very end of life. Let us postpone nothing."',
    author: 'Seneca',
  },
  {
    q: 'Is this meant to cause despair or motivation?',
    a: 'Neither, exactly. The Stoics did not use Memento Mori as a threat. They used it as a clarifying lens. When you know the amount is finite, you stop pretending it is unlimited. You stop treating weeks as if they were drafts. There are no drafts.',
    author: null,
  },
  {
    q: 'How should I use this tool practically?',
    a: 'Open it at the start of a month, a quarter, or a year — not daily. Let the map settle. Ask yourself: given the colored circles behind me and the uncolored ones ahead, what am I actually building? What am I waiting for? Then close it and act on the answer.',
    author: null,
  },
  {
    q: 'The weeks I have lived feel abstract. How do I make them real?',
    a: 'Pick one circle you can place precisely — the week you graduated, the week a loved one died, the week you made a decision you still carry. Find it in the grid. That circle is the same size as every other one. That is the point.',
    author: null,
  },
  {
    q: 'What if my life expectancy is inaccurate?',
    a: 'It always is. The number is not a prediction — it is a frame. Change it and watch the map shift. The uncertainty itself is the lesson: you do not know which circle is your last. The Stoics called this the practice of negative visualization — not pessimism, but honest accounting.',
    author: null,
  },
  {
    q: 'Is this based on any philosophical tradition?',
    a: 'Primarily Stoicism — Marcus Aurelius, Seneca, and Epictetus. The phrase "Memento Mori" was spoken to Roman generals during triumph parades to prevent hubris. A slave would ride beside the victorious general, repeating the phrase. The purpose was not grief; it was precision.',
    author: 'Marcus Aurelius',
  },
  {
    q: 'What should I do with the time I have left?',
    a: 'That question, asked sincerely, is the entire project. Marcus Aurelius offered one answer: "Waste no more time arguing about what a good person should be. Be one." The circles do not care what you choose. But you do. That asymmetry is the only leverage you have.',
    author: 'Marcus Aurelius',
  },
]

function Entry({ q, a, index }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-ink-100 last:border-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-start justify-between py-5 text-left gap-6 group"
      >
        <div className="flex items-start gap-4 min-w-0">
          <span className="text-[10px] text-ink-300 font-light tabular-nums mt-0.5 flex-shrink-0 w-4">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-[15px] text-ink-700 font-light leading-snug group-hover:text-ink-900 transition-colors duration-150">
            {q}
          </span>
        </div>
        <ChevronDown
          size={14}
          className={`flex-shrink-0 mt-1 text-ink-300 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <div className="pb-6 pl-8 pr-6">
          <p className="text-[13px] text-ink-500 font-light leading-relaxed">
            {a}
          </p>
        </div>
      )}
    </div>
  )
}

export default function ReflectionsPanel() {
  return (
    <section className="mt-20 pt-10 border-t border-ink-100">
      <div className="mb-8">
        <h2 className="text-[11px] tracking-[0.2em] text-ink-400 uppercase font-medium mb-2">
          Reflections
        </h2>
        <p className="text-[12px] text-ink-400 font-light max-w-md">
          Questions worth sitting with. The discomfort is the point.
        </p>
      </div>

      <div>
        {ENTRIES.map((entry, i) => (
          <Entry key={i} q={entry.q} a={entry.a} index={i} />
        ))}
      </div>
    </section>
  )
}

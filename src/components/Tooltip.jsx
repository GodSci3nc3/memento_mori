import React from 'react'

export default function Tooltip({ text, children }) {
  const [visible, setVisible] = React.useState(false)
  const [pos, setPos] = React.useState({ x: 0, y: 0 })
  const ref = React.useRef(null)

  const handleMouseEnter = (e) => {
    setVisible(true)
    updatePos(e)
  }

  const handleMouseMove = (e) => {
    updatePos(e)
  }

  const handleMouseLeave = () => {
    setVisible(false)
  }

  const updatePos = (e) => {
    setPos({ x: e.clientX, y: e.clientY })
  }

  return (
    <>
      <div
        ref={ref}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="contents"
      >
        {children}
      </div>
      {visible && text && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{
            left: pos.x + 12,
            top: pos.y - 32,
          }}
        >
          <div
            className="
              bg-ink-900 text-parchment-100
              text-[10px] font-light tracking-wide
              px-2.5 py-1.5
              whitespace-nowrap
              shadow-lg
            "
          >
            {text}
          </div>
        </div>
      )}
    </>
  )
}

import { useEffect, useState } from 'react'

const glyphs = ['+', '.', ':', '/', '[', ']', '·', '=']

// Tile the same scattered coordinates in each column so travelling one tile
// height is a seamless loop, including on ultrawide displays.
export default function PixelField() {
  const [paused, setPaused] = useState(document.hidden)
  useEffect(() => {
    const update = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  return <div className="pixel-field" aria-hidden="true">
    <svg className="print-wave" viewBox="0 0 1440 900" preserveAspectRatio="none" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 8"
        style={{ animationPlayState: paused ? 'paused' : 'running' }}>
        {Array.from({length:32}, (_, row) => (
          <path key={row} opacity={.26 + .7 * Math.sin(Math.PI * row / 32)}
            d={`M -80 ${780 + row * 7} C 380 ${840 - row * 5}, 620 ${175 + row * 13}, 955 ${305 + row * 4} S 1320 ${290 + row * 9}, 1520 ${65 + row * 8}`}/>
        ))}
      </g>
    </svg>
    {[0, 1].map(layer => <svg key={layer} className={`pixel-stream stream-${layer}`}
      style={{ animationPlayState: paused ? 'paused' : 'running' }} focusable="false">
      <defs><pattern id={`drift-${layer}`} width="384" height="320" patternUnits="userSpaceOnUse">
        {Array.from({length: 12}, (_, i) => {
          const x = (i * 109 + layer * 47) % 372 + 4
          const y = (i * 83 + i * i * 9 + layer * 61) % 300 + 10
          return i % 3 === 0
            ? <text key={i} x={x} y={y}>{glyphs[(i + layer) % glyphs.length]}</text>
            : <g key={i} transform={`translate(${x} ${y})`}>
                <rect width="2" height="3"/>
                <rect y="-5" width="2" height="2" opacity=".45"/>
                {i % 2 === 0 && <rect y="-9" width="2" height="1" opacity=".25"/>}
              </g>
        })}
      </pattern></defs>
      <rect width="100%" height="100%" fill={`url(#drift-${layer})`}/>
    </svg>)}
  </div>
}

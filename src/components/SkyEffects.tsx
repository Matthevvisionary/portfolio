import React from 'react'

type Props = { skyMode: 'day' | 'night' }

const stars = [
  { x: 8, y: 12, r: 0.38, opacity: 0.95 },
  { x: 15, y: 7, r: 0.28, opacity: 0.8 },
  { x: 22, y: 20, r: 0.32, opacity: 0.9 },
  { x: 31, y: 14, r: 0.24, opacity: 0.85 },
  { x: 42, y: 8, r: 0.3, opacity: 0.7 },
  { x: 52, y: 24, r: 0.4, opacity: 0.95 },
  { x: 62, y: 10, r: 0.26, opacity: 0.78 },
  { x: 72, y: 18, r: 0.35, opacity: 0.92 },
  { x: 80, y: 6, r: 0.22, opacity: 0.6 },
  { x: 90, y: 28, r: 0.3, opacity: 0.88 },
  { x: 14, y: 45, r: 0.24, opacity: 0.85 },
  { x: 27, y: 58, r: 0.28, opacity: 0.8 },
  { x: 36, y: 44, r: 0.2, opacity: 0.7 },
  { x: 49, y: 62, r: 0.35, opacity: 0.9 },
  { x: 59, y: 48, r: 0.22, opacity: 0.75 },
  { x: 68, y: 56, r: 0.3, opacity: 0.82 },
  { x: 77, y: 42, r: 0.18, opacity: 0.8 },
  { x: 86, y: 64, r: 0.26, opacity: 0.74 },
  { x: 95, y: 50, r: 0.28, opacity: 0.86 }
]

export default function SkyEffects({skyMode}:Props){
  return (
    <div className="sky-overlay" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="sky-svg">
        {skyMode === 'day' ? (
          <g fill="rgba(255,255,255,0.9)">
            <ellipse cx="22" cy="24" rx="16" ry="7" />
            <ellipse cx="40" cy="28" rx="18" ry="8" />
            <ellipse cx="58" cy="22" rx="14" ry="6" />
            <ellipse cx="72" cy="30" rx="12" ry="5" />
            <ellipse cx="18" cy="52" rx="20" ry="8" />
            <ellipse cx="45" cy="58" rx="22" ry="9" />
            <ellipse cx="68" cy="50" rx="16" ry="6" />
          </g>
        ) : (
          <g>
            {stars.map((star,index)=>(
              <circle
                key={index}
                cx={`${star.x}%`}
                cy={`${star.y}%`}
                r={star.r}
                fill="white"
                opacity={star.opacity}
              />
            ))}
          </g>
        )}
      </svg>
    </div>
  )
}

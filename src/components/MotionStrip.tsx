import React from 'react'

export default function MotionStrip(){
  const items = ['FULL-STACK APPS','DESKTOP APPS','BROWSER EXTENSIONS','INTERACTIVE EXPERIENCES','UI/UX','ACCESSIBILITY']
  const loopItems = [...items, ...items]

  return (
    <div className="floating" style={{padding:'8px 20px'}}>
      <div className="marquee glass" style={{padding:'8px 12px'}} aria-hidden>
        <div className="inner">
          {loopItems.map((text,index)=>(
            <span key={`${text}-${index}`} style={{padding:'6px 10px',opacity:0.9}}>
              {text} &bull;
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

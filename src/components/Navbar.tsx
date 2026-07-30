import React from 'react'

type Props = { skyMode: string; setSkyMode: (v:string)=>void }

export default function Navbar({skyMode,setSkyMode}:Props){
  const handleNav = (e:React.MouseEvent, id:string)=>{
    e.preventDefault()
    const el = document.getElementById(id)
    el?.scrollIntoView({behavior:'smooth',block:'center'})
  }
  const toggle = ()=>{
    const next = skyMode === 'day' ? 'night' : 'day'
    setSkyMode(next)
    try{localStorage.setItem('skyMode', next)}catch{}
  }

  return (
    <div className="nav-pill glass">
      <div style={{display:'flex',alignItems:'center',gap:12,fontWeight:700}}>Matthew King</div>
      <div style={{display:'flex',gap:12,alignItems:'center'}} className="nav-links">
        <a href="#projects" onClick={(e)=>handleNav(e,'projects')}>Projects</a>
        <a href="#toolkit" onClick={(e)=>handleNav(e,'toolkit')}>Toolkit</a>
        <a href="#about" onClick={(e)=>handleNav(e,'about')}>About</a>
        <a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noreferrer">Resume</a>
        <a href="#connect" onClick={(e)=>handleNav(e,'connect')}>Connect</a>
      </div>
      <button aria-label="Toggle Sky Mode" onClick={toggle} className="btn">
        {skyMode==='day' ? '🌞' : '🌙'}
      </button>
    </div>
  )
}

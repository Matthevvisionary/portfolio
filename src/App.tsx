import React, {useEffect, useState} from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MotionStrip from './components/MotionStrip'
import Projects from './components/Projects'
import Toolkit from './components/Toolkit'
import About from './components/About'
import Contact from './components/Contact'
import SkyEffects from './components/SkyEffects'

export default function App(){
  const [skyMode,setSkyMode] = useState<'day'|'night'>(()=>{
    try{
      const saved = localStorage.getItem('skyMode')
      if(saved === 'day' || saved === 'night') return saved
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day'
    }catch{ return 'day' }
  })

  useEffect(()=>{
    try{localStorage.setItem('skyMode', skyMode)}catch{}
  },[skyMode])

  return (
    <div className={`sky-wrapper ${skyMode==='night' ? 'night' : ''}`}>
      <SkyEffects skyMode={skyMode} />
      <div style={{minHeight:80}}>
        <Navbar skyMode={skyMode} setSkyMode={setSkyMode} />
      </div>
      <main style={{paddingBottom:80}}>
        <Hero />
        <MotionStrip />
        <Projects />
        <Toolkit />
        <About />
        <Contact />
      </main>
    </div>
  )
}

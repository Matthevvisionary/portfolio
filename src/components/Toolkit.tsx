import React from 'react'
import {skills} from '../data/skills'

export default function Toolkit(){
  return (
    <section id="toolkit" className="floating glass" style={{padding:20}}>
      <h2 className="section-heading">❧Toolkit</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:12,marginTop:12}}>
        <div>
          <h4>Frontend</h4>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{skills.frontend.map(s=><span key={s} className="chip" style={{background:'rgba(6,10,23,0.04)'}}>{s}</span>)}</div>
        </div>
        <div>
          <h4>Backend / Data</h4>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{skills.backend.map(s=><span key={s} className="chip" style={{background:'rgba(6,10,23,0.04)'}}>{s}</span>)}</div>
        </div>
        <div>
          <h4>Desktop / Browser</h4>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{skills.platforms.map(s=><span key={s} className="chip" style={{background:'rgba(6,10,23,0.04)'}}>{s}</span>)}</div>
        </div>
        <div>
          <h4>Tools</h4>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{skills.tools.map(s=><span key={s} className="chip" style={{background:'rgba(6,10,23,0.04)'}}>{s}</span>)}</div>
        </div>
      </div>
    </section>
  )
}

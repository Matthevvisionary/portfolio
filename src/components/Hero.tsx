import React from 'react'

export default function Hero(){
  return (
    <section id="hero" className="floating glass" style={{display:'flex',flexDirection:'column',gap:12}}>
      <h1 className="hero-heading" style={{fontStyle:'normal'}}>Beautiful interfaces. Thoughtful engineering. Meaningful experiences.</h1>
      <p className="hero-copy">I care about how apps work, how they feel, and how people move through them — blending frontend craft, product thinking, and technical execution.</p>
      <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
        <a href="#projects" className="btn hero-projects-btn" onClick={(e)=>{e.preventDefault();document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})}}>View Projects</a>
        <a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noreferrer" className="btn btn-ghost hero-bold-hover-btn">View Resume</a>
        <a href="#connect" onClick={(e)=>{e.preventDefault();document.getElementById('connect')?.scrollIntoView({behavior:'smooth'})}} className="btn hero-underline-hover-btn">Connect</a>
      </div>
      <div className="hero-note">Building full-stack apps, desktop tools, automation scripts, and interactive prototypes.</div>
    </section>
  )
}

import React from 'react'
import type {Project} from '../data/projects'

export default function ProjectCard({p,onOpen}:{p:Project; onOpen:(project:Project)=>void}){
  const openProject = () => onOpen(p)

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if(event.key === 'Enter' || event.key === ' '){
      event.preventDefault()
      openProject()
    }
  }

  return (
    <article
      className="project-card"
      role="button"
      tabIndex={0}
      aria-label={`Open details for ${p.title}`}
      onClick={openProject}
      onKeyDown={onKeyDown}
      style={{minWidth:320,flex:'0 0 320px',display:'flex',flexDirection:'column',gap:12}}
    >
      <div style={{height:160,background:'linear-gradient(135deg, rgba(115,90,255,0.15), rgba(102,230,250,0.12))',borderRadius:10,overflow:'hidden',display:'flex',alignItems:'center',justifyContent:'center'}}>
        {p.mockupVideo ? (
          <video
            src={p.mockupVideo}
            poster={p.mockupPoster}
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            style={{width:'88%',height:'78%',borderRadius:8,objectFit:'cover',background:'#000'}}
          />
        ) : (
          <div style={{width:'88%',height:'78%',background:p.mockupColor ?? '#0b2a44',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',color:p.mockupAccent ?? '#9fcff6',fontSize:14,fontWeight:700,letterSpacing:'0.02em',textTransform:'uppercase'}}>
            {p.mockupText ?? 'Mockup'}
          </div>
        )}
      </div>
      <h3 style={{margin:0,fontSize:18,fontWeight:700}}>{p.title}</h3>
      <p style={{margin:0,opacity:0.9}}>{p.description}</p>
      <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
        {p.tech.map(t=> <span key={t} className="chip" style={{background:'rgba(255,255,255,0.04)'}}>{t}</span>)}
      </div>
      <ul style={{margin:'8px 0 0 0',paddingLeft:20,listStyle:'disc'}}>
        {p.highlights.map(h=> <li key={h} style={{marginBottom:8,lineHeight:1.5,fontSize:13}}>{h}</li>)}
      </ul>
      <span className="btn btn-ghost project-card-cta" style={{marginTop:'auto',justifyContent:'center'}}>View Project</span>
    </article>
  )
}

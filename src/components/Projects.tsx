import React, {useRef, useEffect, useCallback, useState} from 'react'
import {projects} from '../data/projects'
import type {Project} from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

const projectPathPrefix = '/projects/'

function projectFromPath(){
  const path = window.location.pathname
  if(!path.startsWith(projectPathPrefix)) return null
  const id = decodeURIComponent(path.slice(projectPathPrefix.length))
  return projects.find(project=>project.id === id) ?? null
}

export default function Projects(){
  const ref = useRef<HTMLDivElement | null>(null)
  const [selectedProject,setSelectedProject] = useState<Project | null>(()=>projectFromPath())

  const openProject = useCallback((project: Project)=>{
    setSelectedProject(project)
    window.history.pushState({projectId: project.id}, '', `${projectPathPrefix}${encodeURIComponent(project.id)}`)
  },[])

  const closeProject = useCallback(()=>{
    setSelectedProject(null)
    window.history.pushState(null, '', '/')
  },[])

  useEffect(()=>{
    const onPopState = () => setSelectedProject(projectFromPath())
    window.addEventListener('popstate', onPopState)
    return ()=>window.removeEventListener('popstate', onPopState)
  },[])

  useEffect(()=>{
    const el = ref.current
    if(!el) return
    let isDown=false, startX=0, scrollLeft=0
    const onDown = (e:MouseEvent)=>{isDown=true;el.classList.add('active');startX = e.pageX - el.offsetLeft;scrollLeft = el.scrollLeft}
    const onUp = ()=>{isDown=false;el.classList.remove('active')}
    const onMove = (e:MouseEvent)=>{if(!isDown) return; e.preventDefault(); const x = e.pageX - el.offsetLeft; const walk = (x - startX)*1.2; el.scrollLeft = scrollLeft - walk}
    el.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    el.addEventListener('mousemove', onMove)
    return ()=>{
      el.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      el.removeEventListener('mousemove', onMove)
    }
  },[])

  return (
    <section id="projects" className="floating" style={{padding:'18px'}}>
      <div className="projects-heading-row">
        <h2 className="projects-heading">❧Projects</h2>
        <span className="projects-heading-rule" aria-hidden="true" />
      </div>
      <p style={{opacity:0.8}}>Selected projects and experiments.</p>
      <div ref={ref} className="drag-scroll" style={{marginTop:12}}>
        {projects.map(p=> <ProjectCard key={p.id} p={p} onOpen={openProject} />)}
      </div>
      {selectedProject ? <ProjectModal project={selectedProject} onClose={closeProject} /> : null}
    </section>
  )
}

import React, {useEffect, useRef, useState} from 'react'
import {createPortal} from 'react-dom'
import type {Project} from '../data/projects'

export default function ProjectModal({project,onClose}:{project:Project; onClose:()=>void}){
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [isMuted,setIsMuted] = useState(true)

  const toggleMute = () => {
    const video = videoRef.current
    if(!video) return

    video.muted = !video.muted
    setIsMuted(video.muted)

    if(!video.muted) video.volume = Math.max(video.volume, 0.7)
  }

  useEffect(()=>{
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if(event.key === 'Escape') onClose()
    }

    document.body.classList.add('modal-open')
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  },[onClose])

  const modal = (
    <div className="project-modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onMouseDown={(event)=>event.stopPropagation()}
      >
        <header className="project-modal-header">
          <h2 id="project-modal-title">{project.title}</h2>
          <button ref={closeButtonRef} type="button" className="project-modal-close" onClick={onClose} aria-label="Close project details">
            <span aria-hidden="true">x</span>
          </button>
        </header>

        <div className="project-modal-body">
          <div className="project-modal-media">
            <div className="project-modal-video-frame">
              {project.mockupVideo ? (
                <>
                  <video
                    ref={videoRef}
                    key={project.id}
                    src={project.mockupVideo}
                    poster={project.mockupPoster}
                    autoPlay
                    muted
                    controls
                    playsInline
                    preload="auto"
                    onVolumeChange={(event)=>setIsMuted(event.currentTarget.muted)}
                  />
                  {project.hasAudio ? (
                    <button type="button" className="project-modal-mute" onClick={toggleMute}>
                      {isMuted ? 'Unmute' : 'Mute'}
                    </button>
                  ) : null}
                </>
              ) : (
                <div className="project-modal-fallback" style={{background:project.mockupColor ?? '#0b2a44',color:project.mockupAccent ?? '#9fcff6'}}>
                  {project.mockupText ?? project.title}
                </div>
              )}
            </div>

            {project.actions?.length ? (
              <div className="project-modal-actions" aria-label={`${project.title} project links`}>
                {project.actions.map(action=> (
                  action.href ? (
                    <a
                      key={action.label}
                      href={action.href}
                      className={`btn btn-${action.variant ?? 'ghost'}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={action.ariaLabel}
                    >
                      {action.label}
                    </a>
                  ) : (
                    <span
                      key={action.label}
                      className={`btn btn-${action.variant ?? 'ghost'} is-disabled`}
                      aria-disabled="true"
                      aria-label={action.ariaLabel}
                      title="Coming soon"
                    >
                      {action.label}
                    </span>
                  )
                ))}
              </div>
            ) : null}
          </div>

          <div className="project-modal-content">
            {project.modalSections.map(section=> (
              <div key={section.heading}>
                <h3>{section.heading}</h3>
                {section.intro ? <p>{section.intro}</p> : null}
                {section.groups ? (
                  <div className="project-modal-groups">
                    {section.groups.map(group=> (
                      <div key={group.label}>
                        <strong>{group.label}</strong>
                        <p>{group.text}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
                {section.items ? (
                  <ul>
                    {section.items.map(item=> (
                      typeof item === 'string' ? (
                        <li key={item}>{item}</li>
                      ) : 'text' in item ? (
                        <li key={item.label}><strong>{item.label}</strong> {item.text}</li>
                      ) : (
                        <li key={item.title} className="project-modal-nested-item">
                          <span className="project-modal-item-title">{item.title}</span>
                          <ul className="project-modal-sublist">
                            {item.details.map(detail=> (
                              <li key={detail.label}>
                                <strong>{detail.label}:</strong> {detail.text}
                              </li>
                            ))}
                          </ul>
                        </li>
                      )
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}

          </div>
        </div>
      </section>
    </div>
  )

  return createPortal(modal, document.querySelector('.sky-wrapper') ?? document.body)
}

import React from 'react'

export default function Contact(){
  return (
    <section id="connect" className="floating glass" style={{padding:20,maxWidth:640}}>
      <h2 className="section-heading">❧Connect</h2>
      <p>Want to connect, collaborate, or check out the code?</p>
      <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
        <a href="https://github.com/matthevvisionary" className="btn">GitHub</a>
        <a href="https://www.linkedin.com/in/matthew-king-422b68148/" className="btn">LinkedIn</a>
        <a href="mailto:matthevvisionary@gmail.com" className="btn">Email</a>
        <a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noreferrer" className="btn">Resume</a>
      </div>
    </section>
  )
}

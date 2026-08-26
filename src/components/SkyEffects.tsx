import React, {useEffect, useRef} from 'react'

type Props = { skyMode: 'day' | 'night' }

type Cloud = {
  x: number
  y: number
  speed: number
  scale: number
}

type Star = {
  x: number
  y: number
  size: number
  opacity: number
  twinkleSpeed: number
  direction: 1 | -1
}

function DaySkyCanvas(){
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(()=>{
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if(!canvas || !ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobileViewport = window.matchMedia('(max-width: 768px)')
    let animationFrame: number | null = null
    let width = window.innerWidth
    let height = window.innerHeight
    let gradient: CanvasGradient
    let clouds: Cloud[] = []
    let lastFrameTime = performance.now()
    let lastDrawTime = 0

    const makeCloud = ():Cloud => ({
      x: Math.random() * width,
      y: Math.random() * height,
      speed: 12 + Math.random() * 30,
      scale: 0.5 + Math.random() * 0.8
    })

    const drawCloud = (cloud:Cloud) => {
      const baseRadius = 30 * cloud.scale

      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)'
      ctx.beginPath()
      ctx.arc(cloud.x, cloud.y, baseRadius, 0, Math.PI * 2)
      ctx.arc(cloud.x + baseRadius * 0.8, cloud.y - baseRadius * 0.4, baseRadius * 1.2, 0, Math.PI * 2)
      ctx.arc(cloud.x + baseRadius * 1.8, cloud.y, baseRadius * 0.9, 0, Math.PI * 2)
      ctx.arc(cloud.x + baseRadius * 0.9, cloud.y + baseRadius * 0.4, baseRadius * 0.8, 0, Math.PI * 2)
      ctx.closePath()
      ctx.fill()
    }

    const draw = () => {
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)
      clouds.forEach(drawCloud)
    }

    const resize = () => {
      const previousHeight = height
      width = window.innerWidth
      height = window.innerHeight

      // Cap canvas density so high-DPI screens stay crisp without multiplying
      // the full-screen drawing cost excessively.
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      // The gradient only needs to be recreated when the viewport changes.
      gradient = ctx.createLinearGradient(0, 0, 0, height)
      gradient.addColorStop(0, '#8fc8ed')
      gradient.addColorStop(1, '#5aa9dc')

      if(previousHeight > 0){
        clouds.forEach(cloud => {
          cloud.y = Math.min((cloud.y / previousHeight) * height, height)
        })
      }
      draw()
    }

    const stopAnimation = () => {
      if(animationFrame !== null){
        cancelAnimationFrame(animationFrame)
        animationFrame = null
      }
    }

    const animate = (time:number) => {
      const frameInterval = mobileViewport.matches ? 1000 / 30 : 1000 / 60
      const timeSinceDraw = time - lastDrawTime

      if(timeSinceDraw >= frameInterval){
        const deltaSeconds = Math.min((time - lastFrameTime) / 1000, 0.05)
        lastFrameTime = time
        lastDrawTime = time - (timeSinceDraw % frameInterval)

        clouds.forEach(cloud => {
          cloud.x += cloud.speed * deltaSeconds
          if(cloud.x - 100 > width){
            cloud.x = -200
            cloud.y = Math.random() * height
          }
        })
        draw()
      }

      animationFrame = requestAnimationFrame(animate)
    }

    const startAnimation = () => {
      stopAnimation()
      draw()

      if(document.hidden || reducedMotion.matches) return
      lastFrameTime = performance.now()
      lastDrawTime = lastFrameTime
      animationFrame = requestAnimationFrame(animate)
    }

    const handleVisibilityChange = () => {
      if(document.hidden) stopAnimation()
      else startAnimation()
    }

    resize()
    clouds = Array.from({length:5}, makeCloud)
    draw()
    startAnimation()

    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    reducedMotion.addEventListener('change', startAnimation)
    mobileViewport.addEventListener('change', startAnimation)

    return () => {
      stopAnimation()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      reducedMotion.removeEventListener('change', startAnimation)
      mobileViewport.removeEventListener('change', startAnimation)
    }
  },[])

  return <canvas ref={canvasRef} className="sky-canvas" aria-hidden="true" />
}

function NightSkyCanvas(){
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(()=>{
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if(!canvas || !ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const frameInterval = 1000 / 30
    let animationFrame: number | null = null
    let width = window.innerWidth
    let height = window.innerHeight
    let gradient: CanvasGradient
    let lastFrameTime = performance.now()
    let lastDrawTime = 0

    const stars:Star[] = Array.from({length:150},()=>({
      // Normalized coordinates keep the stars evenly distributed after resize.
      x: Math.random(),
      y: Math.random(),
      size: 0.5 + Math.random() * 1.5,
      opacity: 0.1 + Math.random() * 0.9,
      twinkleSpeed: 0.15 + Math.random() * 0.45,
      direction: Math.random() > 0.5 ? 1 : -1
    }))

    const draw = () => {
      ctx.fillStyle = gradient
      ctx.fillRect(0,0,width,height)

      stars.forEach(star=>{
        ctx.fillStyle = `rgba(255,255,255,${star.opacity})`
        ctx.fillRect(star.x * width,star.y * height,star.size,star.size)
      })
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight

      // A density cap avoids excessive full-screen work on high-DPI displays.
      const pixelRatio = Math.min(window.devicePixelRatio || 1,1.5)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0)

      // Recreate the gradient only when its dimensions actually change.
      gradient = ctx.createLinearGradient(0,0,0,height)
      gradient.addColorStop(0,'#020208')
      gradient.addColorStop(0.5,'#0a0a28')
      gradient.addColorStop(1,'#14143c')
      draw()
    }

    const stopAnimation = () => {
      if(animationFrame !== null){
        cancelAnimationFrame(animationFrame)
        animationFrame = null
      }
    }

    const animate = (time:number) => {
      const timeSinceDraw = time - lastDrawTime

      if(timeSinceDraw >= frameInterval){
        const deltaSeconds = Math.min((time - lastFrameTime) / 1000,0.05)
        lastFrameTime = time
        lastDrawTime = time - (timeSinceDraw % frameInterval)

        stars.forEach(star=>{
          star.opacity += star.twinkleSpeed * star.direction * deltaSeconds

          if(star.opacity >= 1){
            star.opacity = 1
            star.direction = -1
          }else if(star.opacity <= 0.1){
            star.opacity = 0.1
            star.direction = 1
          }
        })

        draw()
      }

      animationFrame = requestAnimationFrame(animate)
    }

    const startAnimation = () => {
      stopAnimation()
      draw()

      if(document.hidden || reducedMotion.matches) return
      lastFrameTime = performance.now()
      lastDrawTime = lastFrameTime
      animationFrame = requestAnimationFrame(animate)
    }

    const handleVisibilityChange = () => {
      if(document.hidden) stopAnimation()
      else startAnimation()
    }

    resize()
    startAnimation()

    window.addEventListener('resize',resize)
    document.addEventListener('visibilitychange',handleVisibilityChange)
    reducedMotion.addEventListener('change',startAnimation)

    return ()=>{
      stopAnimation()
      window.removeEventListener('resize',resize)
      document.removeEventListener('visibilitychange',handleVisibilityChange)
      reducedMotion.removeEventListener('change',startAnimation)
    }
  },[])

  return <canvas ref={canvasRef} className="sky-canvas" aria-hidden="true" />
}

export default function SkyEffects({skyMode}:Props){
  if(skyMode === 'day') return <DaySkyCanvas />
  return <NightSkyCanvas />
}

import React, { useEffect, useRef } from 'react'
import './VoiceWaveAnimation.css'

export default function VoiceWaveAnimation() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const animationFrames = 60
    let frame = 0

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width / 2
      const centerY = canvas.height / 2
      const maxRadius = 150
      const waveCount = 5

      // Animated gradient
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, maxRadius)
      gradient.addColorStop(0, 'rgba(16, 185, 129, 0.8)')
      gradient.addColorStop(0.5, 'rgba(16, 185, 129, 0.4)')
      gradient.addColorStop(1, 'rgba(16, 185, 129, 0)')

      for (let i = 0; i < waveCount; i++) {
        const progress = ((frame + i * 10) % animationFrames) / animationFrames
        const radius = maxRadius * progress
        const opacity = 1 - progress

        ctx.strokeStyle = `rgba(16, 185, 129, ${opacity * 0.6})`
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Center microphone icon
      ctx.fillStyle = 'rgba(16, 185, 129, 1)'
      ctx.beginPath()
      ctx.arc(centerX, centerY, 15, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = 'rgba(255, 255, 255, 1)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(centerX, centerY, 15, 0, Math.PI * 2)
      ctx.stroke()

      frame = (frame + 1) % animationFrames

      requestAnimationFrame(animate)
    }

    animate()
  }, [])

  return (
    <div className="voice-wave-container">
      <canvas ref={canvasRef} className="voice-wave-canvas" width={400} height={400} />
    </div>
  )
}

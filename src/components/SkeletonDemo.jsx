import { useRef, useEffect, useState } from 'react'

// Simulated skeleton keypoints for the demo animation
const SKELETON_CONNECTIONS = [
  [0, 1], [0, 2], [1, 3], [2, 4],       // Head → shoulders → elbows
  [5, 6],                                  // Shoulder bridge
  [5, 7], [7, 9], [6, 8], [8, 10],        // Arms
  [5, 11], [6, 12],                        // Torso
  [11, 12],                                // Hip bridge
  [11, 13], [13, 15], [12, 14], [14, 16],  // Legs
]

function generatePose(t) {
  const cx = 300
  const cy = 200
  const breathe = Math.sin(t * 0.8) * 3
  const sway = Math.sin(t * 0.5) * 8
  const armSwing = Math.sin(t * 1.2) * 15
  const legShift = Math.sin(t * 0.6) * 5

  return [
    { x: cx + sway, y: cy - 80 + breathe },           // 0: nose
    { x: cx - 15 + sway, y: cy - 70 + breathe },      // 1: left eye
    { x: cx + 15 + sway, y: cy - 70 + breathe },      // 2: right eye
    { x: cx - 25 + sway, y: cy - 65 + breathe },      // 3: left ear
    { x: cx + 25 + sway, y: cy - 65 + breathe },      // 4: right ear
    { x: cx - 40 + sway, y: cy - 30 + breathe },      // 5: left shoulder
    { x: cx + 40 + sway, y: cy - 30 + breathe },      // 6: right shoulder
    { x: cx - 60 + armSwing, y: cy + 10 + breathe },   // 7: left elbow
    { x: cx + 60 - armSwing, y: cy + 10 + breathe },   // 8: right elbow
    { x: cx - 70 + armSwing * 1.3, y: cy + 50 },       // 9: left wrist
    { x: cx + 70 - armSwing * 1.3, y: cy + 50 },       // 10: right wrist
    { x: cx - 25 + sway * 0.5, y: cy + 50 + breathe }, // 11: left hip
    { x: cx + 25 + sway * 0.5, y: cy + 50 + breathe }, // 12: right hip
    { x: cx - 30 + legShift, y: cy + 110 },             // 13: left knee
    { x: cx + 30 - legShift, y: cy + 110 },             // 14: right knee
    { x: cx - 30 + legShift * 0.8, y: cy + 170 },       // 15: left ankle
    { x: cx + 30 - legShift * 0.8, y: cy + 170 },       // 16: right ankle
  ]
}

export default function SkeletonDemo() {
  const canvasRef = useRef(null)
  const animRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1
    const width = 600
    const height = 400

    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx.scale(dpr, dpr)

    let startTime = null

    function draw(timestamp) {
      if (!startTime) startTime = timestamp
      const t = (timestamp - startTime) / 1000

      // Clear
      ctx.clearRect(0, 0, width, height)

      // Dark background with subtle gradient
      const bgGrad = ctx.createRadialGradient(300, 200, 0, 300, 200, 350)
      bgGrad.addColorStop(0, 'rgba(6, 182, 212, 0.03)')
      bgGrad.addColorStop(1, 'rgba(6, 6, 12, 1)')
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, width, height)

      // Draw subtle grid
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.04)'
      ctx.lineWidth = 0.5
      for (let x = 0; x < width; x += 30) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let y = 0; y < height; y += 30) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      const points = generatePose(t)

      // Draw connections
      SKELETON_CONNECTIONS.forEach(([a, b]) => {
        const pa = points[a]
        const pb = points[b]
        const grad = ctx.createLinearGradient(pa.x, pa.y, pb.x, pb.y)
        grad.addColorStop(0, 'rgba(6, 182, 212, 0.8)')
        grad.addColorStop(1, 'rgba(139, 92, 246, 0.8)')

        ctx.beginPath()
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
        ctx.strokeStyle = grad
        ctx.lineWidth = 2.5
        ctx.lineCap = 'round'
        ctx.stroke()

        // Glow
        ctx.beginPath()
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.15)'
        ctx.lineWidth = 8
        ctx.stroke()
      })

      // Draw joints
      points.forEach((pt, i) => {
        const radius = i === 0 ? 6 : (i <= 4 ? 3 : 5)
        const isHighlight = i === 0 || i === 9 || i === 10 || i === 15 || i === 16

        // Outer glow
        if (isHighlight) {
          const glowGrad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 18)
          glowGrad.addColorStop(0, 'rgba(6, 182, 212, 0.3)')
          glowGrad.addColorStop(1, 'rgba(6, 182, 212, 0)')
          ctx.fillStyle = glowGrad
          ctx.beginPath()
          ctx.arc(pt.x, pt.y, 18, 0, Math.PI * 2)
          ctx.fill()
        }

        // Joint dot
        const jointGrad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, radius)
        jointGrad.addColorStop(0, '#22d3ee')
        jointGrad.addColorStop(1, '#8b5cf6')
        ctx.fillStyle = jointGrad
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2)
        ctx.fill()

        // White core
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)'
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, radius * 0.35, 0, Math.PI * 2)
        ctx.fill()
      })

      // HUD overlay text
      ctx.fillStyle = 'rgba(6, 182, 212, 0.4)'
      ctx.font = '10px "Inter", monospace'
      ctx.fillText('POSE ESTIMATION · DEMO MODE', 16, 24)
      ctx.fillText(`KEYPOINTS: ${points.length}`, 16, 38)
      ctx.fillText(`T: ${t.toFixed(1)}s`, 16, 52)

      // FPS indicator
      ctx.fillStyle = 'rgba(139, 92, 246, 0.4)'
      ctx.fillText('30 FPS', width - 60, 24)

      animRef.current = requestAnimationFrame(draw)
    }

    animRef.current = requestAnimationFrame(draw)

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [])

  return (
    <div className={`relative flex items-center justify-center transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <canvas
        ref={canvasRef}
        className="w-full max-w-[600px] h-auto rounded-lg"
        style={{ aspectRatio: '3/2' }}
        id="skeleton-demo-canvas"
      />
      {/* Corner brackets */}
      <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-cyber-400/40" />
      <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-cyber-400/40" />
      <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-neon-400/40" />
      <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-neon-400/40" />
    </div>
  )
}

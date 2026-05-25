import { useRef, useEffect, useCallback } from 'react'

// 17-keypoint COCO skeleton connections
const SKELETON_CONNECTIONS = [
  [0, 1], [0, 2], [1, 3], [2, 4],       // Head
  [5, 6],                                  // Shoulder bridge
  [5, 7], [7, 9], [6, 8], [8, 10],        // Arms
  [5, 11], [6, 12],                        // Torso
  [11, 12],                                // Hip bridge
  [11, 13], [13, 15], [12, 14], [14, 16],  // Legs
]

/**
 * Generates a simulated 17-keypoint body pose that animates over time.
 * In production this would be replaced by MediaPipe / MoveNet / BlazePose output.
 */
function simulatePose(t, width, height) {
  const cx = width / 2
  const cy = height / 2
  const s = Math.min(width, height) / 500

  const breathe = Math.sin(t * 0.8) * 4 * s
  const sway    = Math.sin(t * 0.5) * 10 * s
  const arms    = Math.sin(t * 1.2) * 20 * s
  const legs    = Math.sin(t * 0.6) * 6 * s

  return [
    { x: cx + sway,                        y: cy - 100 * s + breathe,  confidence: 0.95 }, // nose
    { x: cx - 18 * s + sway,               y: cy -  88 * s + breathe,  confidence: 0.92 }, // left eye
    { x: cx + 18 * s + sway,               y: cy -  88 * s + breathe,  confidence: 0.91 }, // right eye
    { x: cx - 30 * s + sway,               y: cy -  82 * s + breathe,  confidence: 0.88 }, // left ear
    { x: cx + 30 * s + sway,               y: cy -  82 * s + breathe,  confidence: 0.87 }, // right ear
    { x: cx - 50 * s + sway,               y: cy -  38 * s + breathe,  confidence: 0.96 }, // left shoulder
    { x: cx + 50 * s + sway,               y: cy -  38 * s + breathe,  confidence: 0.95 }, // right shoulder
    { x: cx - 75 * s + arms,               y: cy +  12 * s + breathe,  confidence: 0.90 }, // left elbow
    { x: cx + 75 * s - arms,               y: cy +  12 * s + breathe,  confidence: 0.89 }, // right elbow
    { x: cx - 88 * s + arms * 1.3,         y: cy +  62 * s,            confidence: 0.85 }, // left wrist
    { x: cx + 88 * s - arms * 1.3,         y: cy +  62 * s,            confidence: 0.84 }, // right wrist
    { x: cx - 30 * s + sway * 0.5,         y: cy +  62 * s + breathe,  confidence: 0.94 }, // left hip
    { x: cx + 30 * s + sway * 0.5,         y: cy +  62 * s + breathe,  confidence: 0.93 }, // right hip
    { x: cx - 38 * s + legs,               y: cy + 138 * s,            confidence: 0.91 }, // left knee
    { x: cx + 38 * s - legs,               y: cy + 138 * s,            confidence: 0.90 }, // right knee
    { x: cx - 38 * s + legs * 0.8,         y: cy + 212 * s,            confidence: 0.86 }, // left ankle
    { x: cx + 38 * s - legs * 0.8,         y: cy + 212 * s,            confidence: 0.85 }, // right ankle
  ]
}

/**
 * Draws gradient limb connections and glowing joints onto a canvas context.
 */
function renderSkeleton(ctx, keypoints) {
  const minConf = 0.5

  // ---- Connections ----
  SKELETON_CONNECTIONS.forEach(([a, b]) => {
    const pa = keypoints[a]
    const pb = keypoints[b]
    if (pa.confidence < minConf || pb.confidence < minConf) return

    const avgConf = (pa.confidence + pb.confidence) / 2

    // Glow
    ctx.beginPath()
    ctx.moveTo(pa.x, pa.y)
    ctx.lineTo(pb.x, pb.y)
    ctx.strokeStyle = `rgba(6, 182, 212, ${avgConf * 0.15})`
    ctx.lineWidth = 10
    ctx.lineCap = 'round'
    ctx.stroke()

    // Gradient limb
    const grad = ctx.createLinearGradient(pa.x, pa.y, pb.x, pb.y)
    grad.addColorStop(0, `rgba(6, 182, 212, ${pa.confidence * 0.9})`)
    grad.addColorStop(1, `rgba(139, 92, 246, ${pb.confidence * 0.9})`)

    ctx.beginPath()
    ctx.moveTo(pa.x, pa.y)
    ctx.lineTo(pb.x, pb.y)
    ctx.strokeStyle = grad
    ctx.lineWidth = 3
    ctx.lineCap = 'round'
    ctx.stroke()
  })

  // ---- Joints ----
  keypoints.forEach((pt, i) => {
    if (pt.confidence < minConf) return

    const radius = i === 0 ? 7 : i <= 4 ? 4 : 6
    const isEndpoint = [0, 9, 10, 15, 16].includes(i)

    // Outer glow for endpoints
    if (isEndpoint) {
      const glow = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 22)
      glow.addColorStop(0, `rgba(6, 182, 212, ${pt.confidence * 0.35})`)
      glow.addColorStop(1, 'rgba(6, 182, 212, 0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(pt.x, pt.y, 22, 0, Math.PI * 2)
      ctx.fill()
    }

    // Joint circle (gradient)
    const jg = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, radius)
    jg.addColorStop(0, '#22d3ee')
    jg.addColorStop(1, '#8b5cf6')
    ctx.fillStyle = jg
    ctx.beginPath()
    ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2)
    ctx.fill()

    // White core highlight
    ctx.fillStyle = `rgba(255, 255, 255, ${pt.confidence * 0.8})`
    ctx.beginPath()
    ctx.arc(pt.x, pt.y, radius * 0.3, 0, Math.PI * 2)
    ctx.fill()
  })
}

/**
 * Custom hook that drives a canvas-based skeleton overlay render loop
 * on top of a video element.
 *
 * Uses refs for mutable render-loop state so React re-renders don't
 * tear down the animation frame chain.
 *
 * @param {Object} options
 * @param {React.RefObject} options.videoRef     - ref to the <video> element
 * @param {boolean}         options.isStreaming   - whether the webcam is active
 * @param {boolean}         options.showSkeleton  - whether to render the overlay
 * @param {Function}        options.onFpsUpdate      - called each second with current FPS
 * @param {Function}        options.onKeypointUpdate - called each frame with detected keypoint count
 */
export default function useSkeletonRenderer({
  videoRef,
  isStreaming,
  showSkeleton,
  onFpsUpdate,
  onKeypointUpdate,
}) {
  const canvasRef = useRef(null)
  const animRef = useRef(null)
  const startTimeRef = useRef(null)
  const fpsCounter = useRef({ frames: 0, lastTime: 0 })

  // Store mutable copies so the render loop always reads the latest value
  // without needing to be re-created (avoids tearing the rAF chain).
  const showSkeletonRef = useRef(showSkeleton)
  useEffect(() => { showSkeletonRef.current = showSkeleton }, [showSkeleton])

  const onFpsRef = useRef(onFpsUpdate)
  useEffect(() => { onFpsRef.current = onFpsUpdate }, [onFpsUpdate])

  const onKpRef = useRef(onKeypointUpdate)
  useEffect(() => { onKpRef.current = onKeypointUpdate }, [onKeypointUpdate])

  // ---- Render loop ----
  const startLoop = useCallback(() => {
    // Cancel any existing loop
    if (animRef.current) cancelAnimationFrame(animRef.current)
    startTimeRef.current = null
    fpsCounter.current = { frames: 0, lastTime: 0 }

    function frame(timestamp) {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp
        fpsCounter.current.lastTime = timestamp
      }

      const elapsed = (timestamp - startTimeRef.current) / 1000
      const canvas = canvasRef.current
      const video = videoRef.current
      if (!canvas || !video) {
        animRef.current = requestAnimationFrame(frame)
        return
      }

      const w = video.videoWidth || 640
      const h = video.videoHeight || 480

      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }

      const ctx = canvas.getContext('2d')
      ctx.clearRect(0, 0, w, h)

      if (showSkeletonRef.current) {
        const keypoints = simulatePose(elapsed, w, h)
        renderSkeleton(ctx, keypoints)

        const detected = keypoints.filter(kp => kp.confidence > 0.5).length
        onKpRef.current?.(detected)

        // HUD overlay text
        ctx.fillStyle = 'rgba(6, 182, 212, 0.45)'
        ctx.font = '11px "Inter", monospace'
        ctx.fillText('SKELETON OVERLAY · ACTIVE', 14, 22)
        ctx.fillText(`KEYPOINTS: ${detected}/17`, 14, 36)
        ctx.fillText(`T: ${elapsed.toFixed(1)}s`, 14, 50)
      } else {
        onKpRef.current?.(0)
      }

      // FPS
      fpsCounter.current.frames++
      if (timestamp - fpsCounter.current.lastTime >= 1000) {
        onFpsRef.current?.(fpsCounter.current.frames)
        fpsCounter.current.frames = 0
        fpsCounter.current.lastTime = timestamp
      }

      animRef.current = requestAnimationFrame(frame)
    }

    animRef.current = requestAnimationFrame(frame)
  }, [videoRef])

  const stopLoop = useCallback(() => {
    if (animRef.current) {
      cancelAnimationFrame(animRef.current)
      animRef.current = null
    }
    startTimeRef.current = null
  }, [])

  // Start/stop loop when streaming state changes
  useEffect(() => {
    if (isStreaming) {
      startLoop()
    } else {
      stopLoop()
      onFpsUpdate?.(0)
      onKeypointUpdate?.(0)
    }
    return stopLoop
  }, [isStreaming, startLoop, stopLoop, onFpsUpdate, onKeypointUpdate])

  return { canvasRef }
}

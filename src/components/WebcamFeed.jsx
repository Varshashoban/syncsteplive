import { Video, VideoOff, ShieldAlert, ShieldCheck, Loader2, MonitorX, Camera, ChevronDown } from 'lucide-react'
import useWebcam from '../hooks/useWebcam'
import useSkeletonRenderer from '../hooks/useSkeletonRenderer'

/**
 * WebcamFeed — live camera feed with canvas skeleton overlay.
 *
 * Uses two custom hooks:
 *   • useWebcam          – manages getUserMedia, permissions, device enumeration
 *   • useSkeletonRenderer – drives the canvas render loop independently
 *
 * Permission states are shown with distinct UI panels:
 *   idle           → "Start Camera" prompt
 *   requesting     → spinner with "Requesting access…"
 *   denied         → shield icon with instructions to allow in browser settings
 *   not-supported  → browser not supported message
 *   error          → descriptive error with retry button
 *   granted        → live video + overlay
 */
export default function WebcamFeed({
  isStreaming,
  setIsStreaming,
  showSkeleton,
  mirrorMode,
  onFpsUpdate,
  onKeypointUpdate,
}) {
  const {
    videoRef,
    permissionState,
    error,
    resolution,
    devices,
    activeDeviceId,
    startStream,
    stopStream,
    switchCamera,
  } = useWebcam()

  const { canvasRef } = useSkeletonRenderer({
    videoRef,
    isStreaming,
    showSkeleton,
    onFpsUpdate,
    onKeypointUpdate,
  })

  // ---- Handlers ----
  const handleStart = async () => {
    const ok = await startStream()
    if (ok) setIsStreaming(true)
  }

  const handleStop = () => {
    stopStream()
    setIsStreaming(false)
  }

  const handleDeviceChange = async (e) => {
    const id = e.target.value
    const ok = await switchCamera(id)
    if (ok) setIsStreaming(true)
  }

  // Multiple cameras available?
  const hasMultipleCameras = devices.length > 1

  return (
    <div className="relative bg-surface-950 rounded-xl overflow-hidden" id="webcam-feed">
      {/* ===== Video element (always mounted, hidden when not streaming) ===== */}
      <video
        ref={videoRef}
        className={`w-full aspect-video object-cover bg-surface-900 ${mirrorMode ? 'scale-x-[-1]' : ''}`}
        playsInline
        muted
        style={{ display: isStreaming ? 'block' : 'none' }}
        id="webcam-video"
      />

      {/* ===== Canvas overlay for skeleton ===== */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full pointer-events-none ${mirrorMode ? 'scale-x-[-1]' : ''}`}
        style={{ display: isStreaming ? 'block' : 'none' }}
        id="skeleton-overlay-canvas"
      />

      {/* ===== Permission / Placeholder States ===== */}
      {!isStreaming && (
        <div className="aspect-video flex flex-col items-center justify-center gap-5 p-8" id="webcam-placeholder">

          {/* ── IDLE: Ready to start ── */}
          {permissionState === 'idle' && (
            <>
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-surface-800 flex items-center justify-center border border-white/5">
                  <Video className="w-10 h-10 text-gray-600" />
                </div>
                <div className="absolute -inset-4 rounded-3xl border border-dashed border-gray-700/40 animate-pulse" />
              </div>
              <div className="text-center">
                <p className="text-gray-300 text-sm font-medium mb-1">Camera is off</p>
                <p className="text-gray-600 text-xs max-w-xs mx-auto">
                  Your webcam feed will appear here. We'll ask for camera permission when you click start.
                </p>
              </div>
              <button
                onClick={handleStart}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-cyber-500 to-neon-500 text-white font-semibold text-sm shadow-lg shadow-cyber-500/20 hover:shadow-cyber-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
                id="start-webcam-btn"
              >
                <Video className="w-4 h-4" />
                Start Camera
              </button>
            </>
          )}

          {/* ── REQUESTING: Awaiting user permission ── */}
          {permissionState === 'requesting' && (
            <>
              <div className="w-24 h-24 rounded-2xl bg-surface-800 flex items-center justify-center border border-cyber-500/20">
                <Loader2 className="w-10 h-10 text-cyber-400 animate-spin" />
              </div>
              <div className="text-center">
                <p className="text-cyber-300 text-sm font-medium mb-1">Requesting Camera Access</p>
                <p className="text-gray-500 text-xs max-w-xs mx-auto">
                  Please allow camera access in the browser dialog that appeared.
                </p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyber-500/5 border border-cyber-500/10">
                <div className="h-1.5 w-1.5 rounded-full bg-cyber-400 animate-pulse" />
                <span className="text-xs text-cyber-400 font-medium">Waiting for permission…</span>
              </div>
            </>
          )}

          {/* ── DENIED: Permission blocked ── */}
          {permissionState === 'denied' && (
            <>
              <div className="w-24 h-24 rounded-2xl bg-red-500/5 flex items-center justify-center border border-red-500/20">
                <ShieldAlert className="w-10 h-10 text-red-400" />
              </div>
              <div className="text-center">
                <p className="text-red-400 text-sm font-semibold mb-1">Camera Permission Denied</p>
                <p className="text-gray-500 text-xs max-w-sm mx-auto leading-relaxed">
                  {error}
                </p>
              </div>
              <div className="glass rounded-lg p-3 max-w-sm w-full">
                <p className="text-[11px] text-gray-500 leading-relaxed">
                  <strong className="text-gray-400">How to fix:</strong> Click the camera/lock icon in your browser's address bar → Allow camera access → Reload the page.
                </p>
              </div>
              <button
                onClick={handleStart}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass text-gray-300 text-sm font-medium hover:text-white hover:bg-white/5 transition-all duration-200"
                id="retry-webcam-btn"
              >
                <ShieldCheck className="w-4 h-4" />
                Try Again
              </button>
            </>
          )}

          {/* ── NOT SUPPORTED: Browser can't do getUserMedia ── */}
          {permissionState === 'not-supported' && (
            <>
              <div className="w-24 h-24 rounded-2xl bg-amber-500/5 flex items-center justify-center border border-amber-500/20">
                <MonitorX className="w-10 h-10 text-amber-400" />
              </div>
              <div className="text-center">
                <p className="text-amber-400 text-sm font-semibold mb-1">Browser Not Supported</p>
                <p className="text-gray-500 text-xs max-w-sm mx-auto">
                  {error || 'Your browser does not support the getUserMedia API required for webcam access.'}
                </p>
              </div>
              <div className="glass rounded-lg p-3 max-w-sm w-full">
                <p className="text-[11px] text-gray-500">
                  Please use a modern browser such as <strong className="text-gray-400">Chrome, Firefox, Edge, or Safari</strong> on a device with a camera.
                </p>
              </div>
            </>
          )}

          {/* ── ERROR: Generic recoverable error ── */}
          {permissionState === 'error' && (
            <>
              <div className="w-24 h-24 rounded-2xl bg-red-500/5 flex items-center justify-center border border-red-500/15">
                <VideoOff className="w-10 h-10 text-red-400/70" />
              </div>
              <div className="text-center">
                <p className="text-red-400 text-sm font-medium mb-1">Camera Error</p>
                <p className="text-gray-500 text-xs max-w-sm mx-auto">{error}</p>
              </div>
              <button
                onClick={handleStart}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass text-gray-300 text-sm font-medium hover:text-white hover:bg-white/5 transition-all duration-200"
                id="retry-webcam-error-btn"
              >
                Retry
              </button>
            </>
          )}

          {/* ── GRANTED but stopped (user manually stopped the stream) ── */}
          {permissionState === 'granted' && (
            <>
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-surface-800 flex items-center justify-center border border-green-500/10">
                  <ShieldCheck className="w-10 h-10 text-green-500/50" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-gray-300 text-sm font-medium mb-1">Camera Stopped</p>
                <p className="text-gray-600 text-xs">Permission granted — click to resume.</p>
              </div>
              <button
                onClick={handleStart}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-cyber-500 to-neon-500 text-white font-semibold text-sm shadow-lg shadow-cyber-500/20 hover:shadow-cyber-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
                id="resume-webcam-btn"
              >
                <Video className="w-4 h-4" />
                Resume Camera
              </button>
            </>
          )}
        </div>
      )}

      {/* ===== Streaming Controls Overlay ===== */}
      {isStreaming && (
        <>
          {/* Bottom controls bar */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 animate-fade-in">
            {/* Camera selector (only when multiple cameras) */}
            {hasMultipleCameras && (
              <div className="relative">
                <select
                  value={activeDeviceId || ''}
                  onChange={handleDeviceChange}
                  className="appearance-none pl-3 pr-8 py-2.5 rounded-xl glass-strong text-xs text-gray-300 font-medium bg-transparent border-0 outline-none cursor-pointer hover:text-white transition-colors"
                  id="camera-selector"
                >
                  {devices.map((device, i) => (
                    <option key={device.deviceId} value={device.deviceId} className="bg-gray-900 text-gray-300">
                      {device.label || `Camera ${i + 1}`}
                    </option>
                  ))}
                </select>
                <Camera className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500 pointer-events-none" />
              </div>
            )}

            {/* Stop button */}
            <button
              onClick={handleStop}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-strong text-red-400 text-sm font-medium hover:text-red-300 hover:bg-red-500/10 transition-all duration-200"
              id="stop-webcam-btn"
            >
              <VideoOff className="w-4 h-4" />
              Stop Camera
            </button>
          </div>

          {/* Live badge */}
          <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-lg glass-strong text-xs font-medium z-20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            <span className="text-red-400">LIVE</span>
          </div>

          {/* Resolution badge */}
          {resolution.width > 0 && (
            <div className="absolute top-4 left-4 px-2.5 py-1 rounded-md glass-strong text-[10px] font-mono text-gray-500 z-20">
              {resolution.width}×{resolution.height}
            </div>
          )}
        </>
      )}

      {/* ===== Corner decorations ===== */}
      <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-cyber-400/30 pointer-events-none" />
      <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-cyber-400/30 pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-neon-400/30 pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-neon-400/30 pointer-events-none" />
    </div>
  )
}

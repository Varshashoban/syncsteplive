import { useRef, useEffect, useCallback, useState } from 'react'

/**
 * Custom hook for managing webcam access via navigator.mediaDevices.getUserMedia().
 *
 * Handles:
 * - Permission lifecycle: idle → requesting → granted / denied / not-supported
 * - Stream start/stop with full track cleanup
 * - Device enumeration so users can pick a specific camera
 * - Cleanup on unmount (no leaked streams)
 *
 * @param {Object} options
 * @param {Object} options.constraints - getUserMedia video constraints
 * @returns {Object} webcam state and controls
 */
export default function useWebcam({
  constraints = { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
} = {}) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  // Permission / stream lifecycle
  const [permissionState, setPermissionState] = useState('idle') // idle | requesting | granted | denied | not-supported | error
  const [error, setError] = useState(null)
  const [isStreaming, setIsStreaming] = useState(false)

  // Available cameras
  const [devices, setDevices] = useState([])
  const [activeDeviceId, setActiveDeviceId] = useState(null)

  // Stream metadata
  const [resolution, setResolution] = useState({ width: 0, height: 0 })

  // ---- Device enumeration ----
  const enumerateDevices = useCallback(async () => {
    try {
      const allDevices = await navigator.mediaDevices.enumerateDevices()
      const videoDevices = allDevices.filter(d => d.kind === 'videoinput')
      setDevices(videoDevices)
      return videoDevices
    } catch {
      return []
    }
  }, [])

  // ---- Stop stream ----
  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        track.stop()
        track.enabled = false
      })
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setIsStreaming(false)
    setResolution({ width: 0, height: 0 })
  }, [])

  // ---- Start stream ----
  const startStream = useCallback(async (deviceId = null) => {
    // Guard: check API availability
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setPermissionState('not-supported')
      setError('Your browser does not support camera access (getUserMedia API not available).')
      return false
    }

    // Stop any existing stream first
    stopStream()

    setPermissionState('requesting')
    setError(null)

    try {
      const videoConstraints = { ...constraints }

      // If a specific device is requested, override facingMode
      if (deviceId) {
        delete videoConstraints.facingMode
        videoConstraints.deviceId = { exact: deviceId }
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: videoConstraints,
        audio: false,
      })

      streamRef.current = stream

      // Attach to video element
      const video = videoRef.current
      if (!video) {
        // Component unmounted during the async gap — clean up
        stream.getTracks().forEach(t => t.stop())
        return false
      }

      video.srcObject = stream

      // Wait for metadata to resolve actual resolution
      await new Promise((resolve, reject) => {
        video.onloadedmetadata = () => {
          setResolution({
            width: video.videoWidth,
            height: video.videoHeight,
          })
          resolve()
        }
        video.onerror = reject
        // Safety timeout
        setTimeout(resolve, 3000)
      })

      await video.play()

      // Track which device is active
      const track = stream.getVideoTracks()[0]
      if (track) {
        const settings = track.getSettings()
        setActiveDeviceId(settings.deviceId || deviceId)
      }

      setPermissionState('granted')
      setIsStreaming(true)

      // Re-enumerate devices (labels become available after grant)
      enumerateDevices()

      // Listen for track ending (e.g. user revokes permission in browser UI)
      stream.getVideoTracks().forEach(track => {
        track.addEventListener('ended', () => {
          stopStream()
          setPermissionState('idle')
        })
      })

      return true
    } catch (err) {
      console.error('[useWebcam] Error:', err)

      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setPermissionState('denied')
        setError('Camera permission was denied. Please allow camera access in your browser settings and try again.')
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setPermissionState('error')
        setError('No camera device found. Please connect a webcam and try again.')
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        setPermissionState('error')
        setError('Camera is in use by another application. Please close other apps using the camera.')
      } else if (err.name === 'OverconstrainedError') {
        setPermissionState('error')
        setError('Camera does not support the requested resolution. Trying with lower settings...')
      } else {
        setPermissionState('error')
        setError(err.message || 'An unexpected error occurred while accessing the camera.')
      }

      setIsStreaming(false)
      return false
    }
  }, [constraints, stopStream, enumerateDevices])

  // ---- Switch camera ----
  const switchCamera = useCallback(async (deviceId) => {
    if (!deviceId) return false
    return startStream(deviceId)
  }, [startStream])

  // ---- Cleanup on unmount ----
  useEffect(() => {
    return () => stopStream()
  }, [stopStream])

  // ---- Initial device enumeration (labels may be empty until permission is granted) ----
  useEffect(() => {
    enumerateDevices()
  }, [enumerateDevices])

  return {
    // Refs
    videoRef,

    // State
    isStreaming,
    permissionState,
    error,
    resolution,
    devices,
    activeDeviceId,

    // Controls
    startStream,
    stopStream,
    switchCamera,
    enumerateDevices,
  }
}

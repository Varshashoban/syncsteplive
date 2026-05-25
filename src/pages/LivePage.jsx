import { useState } from 'react'
import { Camera, Settings, Maximize2, RotateCcw } from 'lucide-react'
import WebcamFeed from '../components/WebcamFeed'
import StatusPanel from '../components/StatusPanel'

export default function LivePage() {
  const [isStreaming, setIsStreaming] = useState(false)
  const [showSkeleton, setShowSkeleton] = useState(true)
  const [mirrorMode, setMirrorMode] = useState(true)
  const [fps, setFps] = useState(0)
  const [keypointCount, setKeypointCount] = useState(0)

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8" id="live-page">
      <div className="max-w-7xl mx-auto">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
              <div className="relative">
                <Camera className="w-7 h-7 text-cyber-400" />
                {isStreaming && (
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
                  </span>
                )}
              </div>
              Live Session
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {isStreaming ? 'Streaming — AI skeleton overlay active' : 'Start your webcam to begin tracking'}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMirrorMode(!mirrorMode)}
              className={`p-2.5 rounded-lg glass text-sm transition-all duration-200 ${mirrorMode ? 'text-cyber-300' : 'text-gray-500 hover:text-gray-300'}`}
              title="Toggle mirror mode"
              id="mirror-toggle"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowSkeleton(!showSkeleton)}
              className={`p-2.5 rounded-lg glass text-sm transition-all duration-200 ${showSkeleton ? 'text-neon-300' : 'text-gray-500 hover:text-gray-300'}`}
              title="Toggle skeleton overlay"
              id="skeleton-toggle"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              className="p-2.5 rounded-lg glass text-gray-500 hover:text-gray-300 transition-colors"
              title="Fullscreen"
              id="fullscreen-toggle"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Webcam area */}
          <div className="lg:col-span-3">
            <div className="relative rounded-2xl overflow-hidden glass glow-cyber" id="webcam-container">
              <WebcamFeed
                isStreaming={isStreaming}
                setIsStreaming={setIsStreaming}
                showSkeleton={showSkeleton}
                mirrorMode={mirrorMode}
                onFpsUpdate={setFps}
                onKeypointUpdate={setKeypointCount}
              />
            </div>
          </div>

          {/* Status panel */}
          <div className="lg:col-span-1">
            <StatusPanel
              isStreaming={isStreaming}
              fps={fps}
              keypointCount={keypointCount}
              showSkeleton={showSkeleton}
              mirrorMode={mirrorMode}
              onToggleSkeleton={() => setShowSkeleton(!showSkeleton)}
              onToggleMirror={() => setMirrorMode(!mirrorMode)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

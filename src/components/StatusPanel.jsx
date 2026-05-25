import { Activity, Eye, EyeOff, FlipHorizontal, Wifi, WifiOff, Clock, Cpu } from 'lucide-react'

export default function StatusPanel({
  isStreaming,
  fps,
  keypointCount,
  showSkeleton,
  mirrorMode,
  onToggleSkeleton,
  onToggleMirror,
}) {
  return (
    <div className="space-y-4" id="status-panel">
      {/* Connection status */}
      <div className="glass rounded-xl p-5">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Activity className="w-3.5 h-3.5" />
          Session Status
        </h3>

        <div className="space-y-3">
          {/* Stream status */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400 flex items-center gap-2">
              {isStreaming ? <Wifi className="w-3.5 h-3.5 text-green-400" /> : <WifiOff className="w-3.5 h-3.5 text-gray-600" />}
              Stream
            </span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              isStreaming
                ? 'bg-green-500/10 text-green-400'
                : 'bg-gray-500/10 text-gray-500'
            }`}>
              {isStreaming ? 'Active' : 'Idle'}
            </span>
          </div>

          {/* FPS */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-gray-500" />
              FPS
            </span>
            <span className="text-sm font-mono text-cyber-300 font-medium">
              {fps || '—'}
            </span>
          </div>

          {/* Keypoints */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400 flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-gray-500" />
              Keypoints
            </span>
            <span className="text-sm font-mono text-neon-300 font-medium">
              {keypointCount > 0 ? `${keypointCount}/17` : '—'}
            </span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="glass rounded-xl p-5">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Controls
        </h3>

        <div className="space-y-2">
          {/* Skeleton toggle */}
          <button
            onClick={onToggleSkeleton}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
              showSkeleton
                ? 'bg-neon-500/10 text-neon-300 hover:bg-neon-500/15'
                : 'bg-white/[0.02] text-gray-500 hover:bg-white/5 hover:text-gray-300'
            }`}
            id="panel-skeleton-toggle"
          >
            <span className="flex items-center gap-2">
              {showSkeleton ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              Skeleton Overlay
            </span>
            <span className={`text-[10px] font-bold uppercase tracking-wider ${showSkeleton ? 'text-neon-400' : 'text-gray-600'}`}>
              {showSkeleton ? 'ON' : 'OFF'}
            </span>
          </button>

          {/* Mirror toggle */}
          <button
            onClick={onToggleMirror}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
              mirrorMode
                ? 'bg-cyber-500/10 text-cyber-300 hover:bg-cyber-500/15'
                : 'bg-white/[0.02] text-gray-500 hover:bg-white/5 hover:text-gray-300'
            }`}
            id="panel-mirror-toggle"
          >
            <span className="flex items-center gap-2">
              <FlipHorizontal className="w-4 h-4" />
              Mirror Mode
            </span>
            <span className={`text-[10px] font-bold uppercase tracking-wider ${mirrorMode ? 'text-cyber-400' : 'text-gray-600'}`}>
              {mirrorMode ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </div>

      {/* Performance meter */}
      <div className="glass rounded-xl p-5">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Performance
        </h3>

        <div className="space-y-3">
          {/* FPS bar */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-gray-500">Frame Rate</span>
              <span className="text-xs font-mono text-gray-400">{fps}/60</span>
            </div>
            <div className="h-1.5 rounded-full bg-surface-700 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyber-500 to-neon-500 transition-all duration-500"
                style={{ width: `${Math.min((fps / 60) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Keypoint confidence */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-gray-500">Detection</span>
              <span className="text-xs font-mono text-gray-400">
                {keypointCount > 0 ? `${Math.round((keypointCount / 17) * 100)}%` : '—'}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-surface-700 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-neon-500 to-cyber-500 transition-all duration-500"
                style={{ width: `${(keypointCount / 17) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="glass rounded-xl p-5">
        <p className="text-xs text-gray-600 leading-relaxed">
          Skeleton overlay renders a simulated 17-point body pose estimation. Connect an AI model (e.g. MediaPipe, MoveNet) for real detection.
        </p>
      </div>
    </div>
  )
}

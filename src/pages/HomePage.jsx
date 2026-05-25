import { Link } from 'react-router-dom'
import { Camera, Cpu, Zap, Layers, ArrowRight, Activity } from 'lucide-react'
import SkeletonDemo from '../components/SkeletonDemo'

const features = [
  {
    icon: Camera,
    title: 'Live Webcam',
    description: 'Stream your camera feed directly in the browser with zero latency preview.',
    color: 'cyber',
  },
  {
    icon: Cpu,
    title: 'AI Skeleton',
    description: 'Real-time pose estimation renders a skeleton overlay on your body movements.',
    color: 'neon',
  },
  {
    icon: Zap,
    title: 'Instant Analysis',
    description: 'Get immediate feedback on body positioning and motion patterns.',
    color: 'cyber',
  },
  {
    icon: Layers,
    title: 'Canvas Overlay',
    description: 'Transparent canvas layer renders skeleton joints and connections in real-time.',
    color: 'neon',
  },
]

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8" id="hero-section">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium text-cyber-300 mb-8 animate-fade-in-up">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyber-400" />
            </span>
            AI-Powered Motion Tracking
          </div>

          {/* Heading */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <span className="text-white">Track Every </span>
            <span className="text-gradient-cyber">Movement</span>
            <br />
            <span className="text-white">In Real </span>
            <span className="text-gradient-cyber">Time</span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-400 leading-relaxed mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            SyncStep Live uses advanced AI pose estimation to render real-time skeleton overlays on your webcam feed. See your body mechanics like never before.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link
              to="/live"
              className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyber-500 to-neon-500 text-white font-semibold text-base shadow-xl shadow-cyber-500/20 hover:shadow-cyber-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
              id="hero-cta-primary"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
              </span>
              Start Live Session
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <a
              href="#features"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl glass text-gray-300 font-medium text-base hover:text-white hover:bg-white/10 transition-all duration-200"
              id="hero-cta-secondary"
            >
              Explore Features
            </a>
          </div>
        </div>

        {/* Skeleton Demo Preview */}
        <div className="max-w-4xl mx-auto mt-20 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="relative rounded-2xl overflow-hidden glass glow-cyber p-1">
            <div className="rounded-xl overflow-hidden bg-surface-950">
              <SkeletonDemo />
            </div>
            {/* Decorative corner accents */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-cyber-400/30 rounded-tl-2xl" />
            <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-neon-400/30 rounded-tr-2xl" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-neon-400/30 rounded-bl-2xl" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-cyber-400/30 rounded-br-2xl" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8" id="features">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium text-neon-300 mb-4">
              <Activity className="w-3 h-3" />
              Features
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Built for <span className="text-gradient-cyber">Precision</span>
            </h2>
            <p className="max-w-xl mx-auto text-gray-400">
              Everything you need for real-time body tracking and analysis, right in your browser.
            </p>
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" id="features-grid">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              const isCyber = feature.color === 'cyber'
              return (
                <div
                  key={feature.title}
                  className="group relative rounded-xl glass p-6 hover:bg-white/[0.04] transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${0.1 * idx}s` }}
                  id={`feature-card-${idx}`}
                >
                  {/* Icon */}
                  <div className={`
                    w-11 h-11 rounded-lg flex items-center justify-center mb-4 transition-all duration-300
                    ${isCyber
                      ? 'bg-cyber-500/10 text-cyber-400 group-hover:bg-cyber-500/20 group-hover:shadow-lg group-hover:shadow-cyber-500/10'
                      : 'bg-neon-500/10 text-neon-400 group-hover:bg-neon-500/20 group-hover:shadow-lg group-hover:shadow-neon-500/10'
                    }
                  `}>
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-base font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Hover glow */}
                  <div className={`
                    absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none
                    ${isCyber
                      ? 'bg-gradient-to-br from-cyber-500/10 to-transparent'
                      : 'bg-gradient-to-br from-neon-500/10 to-transparent'
                    }
                  `} />
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8" id="stats-section">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '30', unit: 'FPS', label: 'Real-time tracking' },
              { value: '17', unit: 'pts', label: 'Body keypoints' },
              { value: '<50', unit: 'ms', label: 'Inference latency' },
              { value: '100', unit: '%', label: 'Client-side' },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className="text-center glass rounded-xl p-5 animate-fade-in-up"
                style={{ animationDelay: `${0.1 * idx}s` }}
                id={`stat-${idx}`}
              >
                <div className="font-display text-3xl font-bold text-gradient-cyber">
                  {stat.value}
                  <span className="text-lg text-cyber-300">{stat.unit}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8" id="cta-section">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass rounded-2xl p-10 sm:p-14 glow-neon">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to <span className="text-gradient-cyber">Move</span>?
            </h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Launch a live session and experience real-time AI skeleton tracking right in your browser. No downloads required.
            </p>
            <Link
              to="/live"
              className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyber-500 to-neon-500 text-white font-semibold shadow-xl shadow-neon-500/20 hover:shadow-neon-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
              id="bottom-cta"
            >
              Launch Live Session
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

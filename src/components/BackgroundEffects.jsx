export default function BackgroundEffects() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      {/* Primary radial glow */}
      <div className="absolute top-[-20%] left-[50%] translate-x-[-50%] w-[800px] h-[800px] rounded-full bg-cyber-500/[0.04] blur-[120px]" />
      
      {/* Secondary accent glow */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-neon-500/[0.05] blur-[100px] animate-glow-pulse" />

      {/* Tertiary subtle glow */}
      <div className="absolute top-[40%] left-[-5%] w-[400px] h-[400px] rounded-full bg-cyber-600/[0.03] blur-[80px] animate-glow-pulse" style={{ animationDelay: '1.5s' }} />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Scan line effect */}
      <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-400/20 to-transparent animate-scan-line" />
    </div>
  )
}

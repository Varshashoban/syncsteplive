import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Activity, Menu, X } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/live', label: 'Live Session' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 glass-strong" id="main-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group" id="nav-logo">
            <div className="relative">
              <Activity className="w-7 h-7 text-cyber-400 transition-transform duration-300 group-hover:scale-110" />
              <div className="absolute inset-0 w-7 h-7 bg-cyber-400/30 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight">
              <span className="text-white">Sync</span>
              <span className="text-gradient-cyber">Step</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" id="desktop-nav">
            {navLinks.map(({ to, label }) => {
              const isActive = location.pathname === to
              return (
                <Link
                  key={to}
                  to={to}
                  className={`
                    relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive
                      ? 'text-cyber-300 bg-cyber-500/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  {label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-cyber-400 rounded-full" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/live"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-cyber-500 to-neon-500 text-white text-sm font-semibold shadow-lg shadow-cyber-500/20 hover:shadow-cyber-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
              id="nav-cta"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              Go Live
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Toggle navigation"
              id="mobile-menu-toggle"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 animate-fade-in" id="mobile-nav">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map(({ to, label }) => {
              const isActive = location.pathname === to
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={`
                    block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors
                    ${isActive
                      ? 'text-cyber-300 bg-cyber-500/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  {label}
                </Link>
              )
            })}
            <Link
              to="/live"
              onClick={() => setMobileOpen(false)}
              className="block mt-2 text-center px-4 py-2.5 rounded-lg bg-gradient-to-r from-cyber-500 to-neon-500 text-white text-sm font-semibold"
            >
              Go Live
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

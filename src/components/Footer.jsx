import { Activity, Globe, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <Activity className="w-5 h-5 text-cyber-400" />
            <span className="font-display text-lg font-bold tracking-tight">
              <span className="text-white">Sync</span>
              <span className="text-gradient-cyber">Step</span>
            </span>
          </div>

          {/* Tagline */}
          <p className="text-sm text-gray-500 text-center">
            Real-time AI motion tracking &middot; Powered by computer vision
          </p>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-gray-500 hover:text-cyber-400 transition-colors duration-200"
              aria-label="GitHub"
              id="footer-github"
            >
              <Globe className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-cyber-400 transition-colors duration-200"
              aria-label="Twitter"
              id="footer-twitter"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} SyncStep Live. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

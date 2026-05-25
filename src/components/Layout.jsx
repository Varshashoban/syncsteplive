import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import BackgroundEffects from './BackgroundEffects'

export default function Layout() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      <BackgroundEffects />
      <Navbar />
      <main className="flex-1 relative z-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

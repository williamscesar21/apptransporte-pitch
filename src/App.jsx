import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Verticals from './components/Verticals.jsx'
import Mockups from './components/Mockups.jsx'
import Features from './components/Features.jsx'
import UserFlow from './components/UserFlow.jsx'
import AdminPanel from './components/AdminPanel.jsx'
import WhiteLabel from './components/WhiteLabel.jsx'
import Pricing from './components/Pricing.jsx'
import Roadmap from './components/Roadmap.jsx'
import Metrics from './components/Metrics.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'
import Divider from './components/Divider.jsx'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-wb-deep text-wb-cream">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-radial-dark" />
        <div className="absolute inset-0 bg-grid-dots opacity-40" />
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-wb-primary/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-wb-electric/10 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full bg-wb-glow/10 blur-[140px]" />
      </div>

      <Navbar />
      <main>
        <Hero />
        <Divider />
        <Verticals />
        <Divider />
        <Mockups />
        <Divider />
        <Features />
        <Divider />
        <UserFlow />
        <Divider />
        <AdminPanel />
        <Divider />
        <WhiteLabel />
        <Divider />
        <Pricing />
        <Divider />
        <Roadmap />
        <Divider />
        <Metrics />
        <Divider />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

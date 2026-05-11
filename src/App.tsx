import { HeroSection } from '@/components/landing/HeroSection'
import { FeaturesSection } from '@/components/landing/FeaturesSection'
import { StepsSection } from '@/components/landing/StepsSection'
import { ComparisonSection } from '@/components/landing/ComparisonSection'
import { TrustSection } from '@/components/landing/TrustSection'
import { DownloadSection } from '@/components/landing/DownloadSection'
import { Footer } from '@/components/landing/Footer'
import { StatsBar } from '@/components/landing/StatsBar'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <StatsBar />
      <HeroSection />
      <FeaturesSection />
      <StepsSection />
      <ComparisonSection />
      <TrustSection />
      <DownloadSection />
      <Footer />
    </div>
  )
}

export default App
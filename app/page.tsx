import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { OverviewSection } from "@/components/overview-section"
import { FeaturesSection } from "@/components/features-section"
import { TechnologySection } from "@/components/technology-section"
import { ResultsSection } from "@/components/results-section"
import { TeamSection } from "@/components/team-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <OverviewSection />
        <FeaturesSection />
        <TechnologySection />
        <ResultsSection />
        <TeamSection />
      </main>
      <Footer />
    </div>
  )
}

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Award, Users, Zap } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      {/* Animated Train Line */}
      <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-20 train-animation"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <Badge variant="secondary" className="mb-6 text-sm px-4 py-2">
            <Award className="w-4 h-4 mr-2" />
            Smart India Hackathon 2025
          </Badge>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 gradient-text text-balance">
            AI-Driven Metro Train Optimization
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance max-w-3xl mx-auto">
            Revolutionary XGBoost + Deep Q-Networks solution for Kochi Metro Rail Limited, achieving{" "}
            <span className="text-accent font-semibold">94% accuracy</span> in intelligent train induction planning
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2">
              <Zap className="w-5 h-5 text-accent" />
              <span className="font-semibold">94% Accuracy</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Users className="w-5 h-5 text-accent" />
              <span className="font-semibold">Team SIH2025Kochi</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Award className="w-5 h-5 text-accent" />
              <span className="font-semibold">387% ROI</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6">
              Explore Technology
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
              View Results
            </Button>
          </div>

          {/* Tech Stack */}
          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground mb-4">Powered by</p>
            <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
              <span>XGBoost</span>
              <span>Deep Q-Networks</span>
              <span>Python</span>
              <span>Real-time Analytics</span>
              <span>FastAPI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

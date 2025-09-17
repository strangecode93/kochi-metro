import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Target, Shield, TrendingUp, Clock, Users } from "lucide-react"

export function OverviewSection() {
  const challenges = [
    {
      icon: Clock,
      title: "Manual Decision Making",
      description:
        "Traditional systems rely on human expertise and rule-based systems, leading to time-compressed decisions (21:00-23:00 IST)",
    },
    {
      icon: Target,
      title: "Suboptimal Resource Allocation",
      description: "Lack of intelligent prioritization leads to inefficient use of 25 four-car trainsets",
    },
    {
      icon: TrendingUp,
      title: "Reactive Maintenance",
      description: "Maintenance scheduled on fixed intervals rather than actual condition assessment",
    },
  ]

  const solutions = [
    {
      icon: Brain,
      title: "Intelligent State Assessment",
      description:
        "XGBoost model analyzes train condition, maintenance status, and operational context with 94% accuracy",
      accuracy: "94%",
    },
    {
      icon: Shield,
      title: "Safety-First Decision Making",
      description: "DQN agent prioritizes safety while optimizing revenue, efficiency, and passenger experience",
      improvement: "98.7%",
    },
    {
      icon: Users,
      title: "Multi-Objective Optimization",
      description:
        "Balances competing objectives: safety, revenue optimization, maintenance efficiency, and passenger satisfaction",
      roi: "387%",
    },
  ]

  return (
    <section id="overview" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Problem & Solution
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Transforming Metro Operations with AI</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Kochi Metro Rail Limited faces complex daily optimization challenges in deciding operational status for 25
            four-car trainsets. Our AI solution revolutionizes this process.
          </p>
        </div>

        {/* Current Challenges */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center mb-10">Current Industry Challenges</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {challenges.map((challenge, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <challenge.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                  <CardTitle className="text-lg">{challenge.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">{challenge.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Our Solution */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-10">Our AI-Driven Solution</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solutions.map((solution, index) => (
              <Card key={index} className="text-center border-accent/20 hover:border-accent/40 transition-colors">
                <CardHeader>
                  <solution.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                  <CardTitle className="text-lg">{solution.title}</CardTitle>
                  {solution.accuracy && (
                    <Badge variant="secondary" className="mx-auto w-fit">
                      {solution.accuracy} Accuracy
                    </Badge>
                  )}
                  {solution.improvement && (
                    <Badge variant="secondary" className="mx-auto w-fit">
                      {solution.improvement} Safety Improvement
                    </Badge>
                  )}
                  {solution.roi && (
                    <Badge variant="secondary" className="mx-auto w-fit">
                      {solution.roi} ROI
                    </Badge>
                  )}
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">{solution.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="mt-20 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div>
              <div className="text-3xl font-bold text-accent mb-2">94%</div>
              <div className="text-sm text-muted-foreground">Classification Accuracy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">387%</div>
              <div className="text-sm text-muted-foreground">Return on Investment</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">11.7%</div>
              <div className="text-sm text-muted-foreground">Cost Reduction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">200ms</div>
              <div className="text-sm text-muted-foreground">Response Time</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, DollarSign, Shield, Clock, Users, Zap } from "lucide-react"

export function ResultsSection() {
  const businessImpacts = [
    {
      icon: DollarSign,
      title: "Cost Reduction",
      value: "11.7%",
      description: "Maintenance cost savings through intelligent scheduling",
      color: "text-green-600",
    },
    {
      icon: TrendingUp,
      title: "Revenue Enhancement",
      value: "14.3%",
      description: "Service availability increase during peak hours",
      color: "text-blue-600",
    },
    {
      icon: Shield,
      title: "Safety Improvement",
      value: "98.7%",
      description: "Safety violation prevention through predictive analysis",
      color: "text-red-600",
    },
    {
      icon: Clock,
      title: "Decision Speed",
      value: "87%",
      description: "Faster decision-making (15 min → 2 min)",
      color: "text-purple-600",
    },
  ]

  const financialMetrics = [
    {
      category: "Operational Cost Savings",
      amount: "$2.1M",
      breakdown: [
        { item: "Maintenance optimization", value: "$1.2M" },
        { item: "Energy efficiency", value: "$450K" },
        { item: "Labor optimization", value: "$300K" },
        { item: "Resource utilization", value: "$150K" },
      ],
    },
    {
      category: "Revenue Enhancement",
      amount: "$3.4M",
      breakdown: [
        { item: "Increased service availability", value: "$2.1M" },
        { item: "Peak hour optimization", value: "$800K" },
        { item: "Reduced service disruptions", value: "$400K" },
        { item: "Improved customer satisfaction", value: "$100K" },
      ],
    },
    {
      category: "Risk Mitigation Value",
      amount: "$1.8M",
      breakdown: [
        { item: "Accident prevention", value: "$1.2M" },
        { item: "Regulatory compliance", value: "$300K" },
        { item: "Reputation protection", value: "$200K" },
        { item: "Insurance premium reduction", value: "$100K" },
      ],
    },
  ]

  const operationalKPIs = [
    { metric: "Service Reliability", improvement: 18.7 },
    { metric: "Maintenance Efficiency", improvement: 22.3 },
    { metric: "Resource Utilization", improvement: 15.8 },
    { metric: "Decision Speed", improvement: 87.0 },
    { metric: "Safety Compliance", improvement: 12.4 },
    { metric: "Customer Satisfaction", improvement: 8.9 },
  ]

  return (
    <section id="results" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Results & Impact
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Measurable Business Impact</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Our AI solution delivers significant improvements across safety, efficiency, and financial performance
            metrics
          </p>
        </div>

        {/* Key Business Impacts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {businessImpacts.map((impact, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <impact.icon className={`w-12 h-12 mx-auto mb-2 ${impact.color}`} />
                <CardTitle className="text-3xl font-bold text-accent">{impact.value}</CardTitle>
                <CardDescription className="font-semibold">{impact.title}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{impact.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Financial Impact Breakdown */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-10">Annual Financial Benefits</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {financialMetrics.map((metric, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{metric.category}</CardTitle>
                  <CardDescription className="text-2xl font-bold text-accent">{metric.amount}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {metric.breakdown.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex justify-between text-sm">
                        <span>{item.item}</span>
                        <span className="font-semibold">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Total ROI */}
          <div className="mt-8 text-center">
            <Card className="max-w-md mx-auto border-accent/20">
              <CardHeader>
                <CardTitle className="text-xl">Total Annual Benefit</CardTitle>
                <CardDescription className="text-4xl font-bold text-accent">$7.3M</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Implementation Cost:</span>
                    <span className="font-semibold">$1.5M</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>ROI:</span>
                    <span className="font-semibold text-accent">387%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Payback Period:</span>
                    <span className="font-semibold">2.5 months</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Operational KPI Improvements */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-10">Operational Excellence Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {operationalKPIs.map((kpi, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{kpi.metric}</CardTitle>
                  <CardDescription className="text-2xl font-bold text-accent">+{kpi.improvement}%</CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress value={Math.min(kpi.improvement, 100)} className="h-3" />
                  <p className="text-xs text-muted-foreground mt-2">Improvement over baseline</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Competitive Advantages */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-10">Strategic Competitive Advantages</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Zap className="w-8 h-8 text-accent mb-2" />
                <CardTitle className="text-lg">Technology Leadership</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  First AI-powered metro optimization system in the region, setting new industry standards
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Users className="w-8 h-8 text-accent mb-2" />
                <CardTitle className="text-lg">Operational Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Industry-leading efficiency metrics with data-driven decision making culture
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <TrendingUp className="w-8 h-8 text-accent mb-2" />
                <CardTitle className="text-lg">Future-Ready Infrastructure</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Scalable solution adaptable to new technologies and expanding metro networks
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

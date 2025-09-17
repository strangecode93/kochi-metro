"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Monitor, AlertTriangle, MessageSquare, RotateCcw } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Calendar,
      title: "Detailed Automatic Scheduling",
      description:
        "AI-powered scheduling system that automatically optimizes train assignments based on real-time conditions, maintenance requirements, and passenger demand patterns.",
      badge: "XGBoost ML",
    },
    {
      icon: Monitor,
      title: "Real-time Monitoring",
      description:
        "Continuous monitoring of train conditions, operational status, and system performance with live dashboards and instant notifications for operators.",
      badge: "Live Analytics",
    },
    {
      icon: AlertTriangle,
      title: "SOS Alert Systems",
      description:
        "Immediate emergency detection and response system that triggers alerts for safety violations, equipment failures, and critical operational issues.",
      badge: "Safety Critical",
    },
    {
      icon: MessageSquare,
      title: "AI Reasoning Chatbot",
      description:
        "Intelligent chatbot that provides detailed explanations for train selection decisions, helping operators understand the AI's reasoning process.",
      badge: "Explainable AI",
    },
    {
      icon: RotateCcw,
      title: "Emergency Rescheduling",
      description:
        "Instant rescheduling capabilities that automatically reassign trains during emergencies, malfunctions, or unexpected operational disruptions.",
      badge: "DQN RL",
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-orange-600 border-orange-600">
            System Features
          </Badge>
          <h2 className="text-4xl font-bold mb-4">Advanced AI-Powered Features</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our intelligent metro train optimization system delivers cutting-edge features that revolutionize railway
            operations through advanced machine learning and real-time analytics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-orange-200 dark:hover:border-orange-800"
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 rounded-full bg-orange-100 dark:bg-orange-900/20 w-fit group-hover:bg-orange-200 dark:group-hover:bg-orange-900/40 transition-colors">
                  <feature.icon className="h-8 w-8 text-orange-600" />
                </div>
                <Badge variant="secondary" className="mb-2 w-fit mx-auto">
                  {feature.badge}
                </Badge>
                <CardTitle className="text-xl font-semibold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-transparent dark:from-orange-950/20 dark:to-orange-900/20 rounded-full border border-orange-200 dark:border-orange-800">
            <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-orange-700 dark:text-orange-300">
              All features powered by our hybrid XGBoost-DQN architecture
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

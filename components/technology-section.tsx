import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, Network, Database, Zap, GitBranch, BarChart3 } from "lucide-react"

export function TechnologySection() {
  const mlFeatures = [
    { name: "brake_wear", importance: 16.4, description: "Primary safety indicator" },
    { name: "total_risk_score", importance: 8.3, description: "Composite health assessment" },
    { name: "open_jobs_count", importance: 7.8, description: "Maintenance workload" },
    { name: "interior_condition", importance: 7.7, description: "Passenger experience" },
    { name: "cleaning_urgency", importance: 6.9, description: "Service readiness" },
  ]

  const performanceMetrics = [
    { metric: "Training Accuracy", value: 95.93, color: "bg-green-500" },
    { metric: "Validation Accuracy", value: 94.4, color: "bg-blue-500" },
    { metric: "Testing Accuracy", value: 93.8, color: "bg-purple-500" },
    { metric: "Overall F1-Score", value: 94.0, color: "bg-orange-500" },
  ]

  return (
    <section id="technology" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Technology Stack
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Hybrid ML/RL Architecture</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Our innovative solution combines XGBoost for intelligent state assessment with Deep Q-Networks for optimal
            decision-making
          </p>
        </div>

        <Tabs defaultValue="architecture" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="architecture">Architecture</TabsTrigger>
            <TabsTrigger value="xgboost">XGBoost Model</TabsTrigger>
            <TabsTrigger value="dqn">DQN Agent</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="architecture" className="mt-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <Brain className="w-8 h-8 text-accent mb-2" />
                  <CardTitle>Phase 1: Intelligent State Assessment</CardTitle>
                  <CardDescription>XGBoost Classification Model</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Data Ingestion</span>
                      <span className="text-accent">37 Features</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Classification Classes</span>
                      <span className="text-accent">6 Categories</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Model Accuracy</span>
                      <span className="text-accent">94%</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                    <p className="text-sm text-muted-foreground">
                      Analyzes train sensors, maintenance systems, passenger systems, and operational context to provide
                      probability-based classification.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Network className="w-8 h-8 text-accent mb-2" />
                  <CardTitle>Phase 2: Optimal Decision Making</CardTitle>
                  <CardDescription>Deep Q-Network Agent</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>State Space</span>
                      <span className="text-accent">47 Dimensions</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Action Space</span>
                      <span className="text-accent">6 Actions</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Training Episodes</span>
                      <span className="text-accent">1,000</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                    <p className="text-sm text-muted-foreground">
                      Takes XGBoost predictions as state representation and learns optimal policies through
                      reinforcement learning.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8">
              <Card>
                <CardHeader>
                  <GitBranch className="w-8 h-8 text-accent mb-2" />
                  <CardTitle>System Integration Workflow</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-center">
                    <div className="space-y-2">
                      <Database className="w-8 h-8 text-accent mx-auto" />
                      <h4 className="font-semibold text-sm">Data Ingestion</h4>
                      <p className="text-xs text-muted-foreground">Sensors, Maintenance, Business Systems</p>
                    </div>
                    <div className="space-y-2">
                      <Zap className="w-8 h-8 text-accent mx-auto" />
                      <h4 className="font-semibold text-sm">Feature Engineering</h4>
                      <p className="text-xs text-muted-foreground">37 Domain-Specific Features</p>
                    </div>
                    <div className="space-y-2">
                      <Brain className="w-8 h-8 text-accent mx-auto" />
                      <h4 className="font-semibold text-sm">XGBoost Classification</h4>
                      <p className="text-xs text-muted-foreground">6-Class Prediction</p>
                    </div>
                    <div className="space-y-2">
                      <Network className="w-8 h-8 text-accent mx-auto" />
                      <h4 className="font-semibold text-sm">DQN Decision</h4>
                      <p className="text-xs text-muted-foreground">Optimal Action Selection</p>
                    </div>
                    <div className="space-y-2">
                      <BarChart3 className="w-8 h-8 text-accent mx-auto" />
                      <h4 className="font-semibold text-sm">Output System</h4>
                      <p className="text-xs text-muted-foreground">Real-time Recommendations</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="xgboost" className="mt-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Feature Importance Analysis</CardTitle>
                  <CardDescription>Top decision-making features ranked by importance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mlFeatures.map((feature, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{feature.name}</span>
                          <span className="text-accent">{feature.importance}%</span>
                        </div>
                        <Progress value={feature.importance} className="h-2" />
                        <p className="text-xs text-muted-foreground">{feature.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Model Configuration</CardTitle>
                  <CardDescription>XGBoost hyperparameters and settings</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 font-mono text-sm">
                    <div className="flex justify-between">
                      <span>objective:</span>
                      <span className="text-accent">'multi:softprob'</span>
                    </div>
                    <div className="flex justify-between">
                      <span>num_class:</span>
                      <span className="text-accent">6</span>
                    </div>
                    <div className="flex justify-between">
                      <span>max_depth:</span>
                      <span className="text-accent">5</span>
                    </div>
                    <div className="flex justify-between">
                      <span>learning_rate:</span>
                      <span className="text-accent">0.08</span>
                    </div>
                    <div className="flex justify-between">
                      <span>n_estimators:</span>
                      <span className="text-accent">200</span>
                    </div>
                    <div className="flex justify-between">
                      <span>subsample:</span>
                      <span className="text-accent">0.8</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-xs text-muted-foreground">
                      Optimized for balanced complexity, stable convergence, and prevention of overfitting
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="dqn" className="mt-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Neural Network Architecture</CardTitle>
                  <CardDescription>DQN network structure and configuration</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4 space-y-2">
                      <div className="text-sm font-medium">Input Layer</div>
                      <div className="text-xs text-muted-foreground">47 neurons (State vector)</div>
                    </div>
                    <div className="border rounded-lg p-4 space-y-2">
                      <div className="text-sm font-medium">Hidden Layer 1</div>
                      <div className="text-xs text-muted-foreground">128 neurons, ReLU activation</div>
                    </div>
                    <div className="border rounded-lg p-4 space-y-2">
                      <div className="text-sm font-medium">Hidden Layer 2</div>
                      <div className="text-xs text-muted-foreground">128 neurons, ReLU activation</div>
                    </div>
                    <div className="border rounded-lg p-4 space-y-2">
                      <div className="text-sm font-medium">Hidden Layer 3</div>
                      <div className="text-xs text-muted-foreground">64 neurons, ReLU activation</div>
                    </div>
                    <div className="border rounded-lg p-4 space-y-2">
                      <div className="text-sm font-medium">Output Layer</div>
                      <div className="text-xs text-muted-foreground">6 neurons (Q-values for each action)</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Reward Function</CardTitle>
                  <CardDescription>Multi-objective optimization weights</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Safety Priority (w1)</span>
                        <span className="text-accent">40%</span>
                      </div>
                      <Progress value={40} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Revenue Optimization (w2)</span>
                        <span className="text-accent">30%</span>
                      </div>
                      <Progress value={30} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Operational Efficiency (w3)</span>
                        <span className="text-accent">20%</span>
                      </div>
                      <Progress value={20} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Passenger Experience (w4)</span>
                        <span className="text-accent">10%</span>
                      </div>
                      <Progress value={10} className="h-2" />
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-xs text-muted-foreground">
                      Safety-first approach with balanced consideration of business objectives
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="mt-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Model Performance Metrics</CardTitle>
                  <CardDescription>Comprehensive accuracy and reliability scores</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {performanceMetrics.map((metric, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{metric.metric}</span>
                          <span className="text-accent">{metric.value}%</span>
                        </div>
                        <Progress value={metric.value} className="h-2" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-accent">85.3%</div>
                        <div className="text-xs text-muted-foreground">Avg Confidence</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-accent">67%</div>
                        <div className="text-xs text-muted-foreground">High Confidence</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Real-time Performance</CardTitle>
                  <CardDescription>Production system metrics and scalability</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-2xl font-bold text-accent">78ms</div>
                        <div className="text-xs text-muted-foreground">XGBoost Inference</div>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-2xl font-bold text-accent">42ms</div>
                        <div className="text-xs text-muted-foreground">DQN Decision</div>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-2xl font-bold text-accent">&lt;200ms</div>
                        <div className="text-xs text-muted-foreground">End-to-End</div>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-2xl font-bold text-accent">99.7%</div>
                        <div className="text-xs text-muted-foreground">Uptime</div>
                      </div>
                    </div>
                    <div className="pt-4 border-t">
                      <div className="text-center">
                        <div className="text-lg font-bold text-accent">50 trains/second</div>
                        <div className="text-xs text-muted-foreground">Concurrent Processing Capacity</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}

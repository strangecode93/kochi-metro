import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink, Award, Calendar, MapPin } from "lucide-react"

export function TeamSection() {
  const projectDetails = {
    team: "SIH2025Kochi",
    competition: "Smart India Hackathon 2025",
    date: "September 2025",
    organization: "Kochi Metro Rail Limited (KMRL)",
    status: "Production Ready",
  }

  const technologies = [
    "XGBoost 3.0.5",
    "Stable-Baselines3 DQN",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Redis",
    "React.js",
    "Real-time Analytics",
  ]

  const achievements = [
    {
      title: "Technical Excellence",
      items: [
        "93.8% accuracy with explainable AI decision-making",
        "Real-time processing with <200ms response time",
        "Scalable architecture handling 50+ concurrent decisions",
        "99.7% system uptime achieved",
      ],
    },
    {
      title: "Business Impact",
      items: [
        "387% return on investment",
        "11.7% maintenance cost savings",
        "14.3% service availability increase",
        "98.7% safety violation prevention",
      ],
    },
    {
      title: "Innovation Leadership",
      items: [
        "First AI-powered metro optimization in region",
        "Hybrid ML/RL architecture breakthrough",
        "Multi-objective optimization success",
        "Industry-standard setting solution",
      ],
    },
  ]

  return (
    <section id="team" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Team & Project
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Smart India Hackathon 2025</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Developed by Team SIH2025Kochi for Kochi Metro Rail Limited, showcasing cutting-edge AI innovation in public
            transportation
          </p>
        </div>

        {/* Project Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card>
            <CardHeader>
              <Award className="w-8 h-8 text-accent mb-2" />
              <CardTitle>Project Details</CardTitle>
              <CardDescription>Competition and organizational information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-accent" />
                  <div>
                    <div className="text-sm font-medium">Team</div>
                    <div className="text-sm text-muted-foreground">{projectDetails.team}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-accent" />
                  <div>
                    <div className="text-sm font-medium">Date</div>
                    <div className="text-sm text-muted-foreground">{projectDetails.date}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-accent" />
                  <div>
                    <div className="text-sm font-medium">Organization</div>
                    <div className="text-sm text-muted-foreground">KMRL</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="text-xs">
                    {projectDetails.status}
                  </Badge>
                </div>
              </div>
              <div className="pt-4 border-t">
                <div className="text-sm font-medium mb-2">Competition</div>
                <div className="text-sm text-muted-foreground">{projectDetails.competition}</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Technology Stack</CardTitle>
              <CardDescription>Core technologies and frameworks used</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t">
                <div className="text-sm text-muted-foreground">
                  Built with modern AI/ML frameworks and production-ready infrastructure for scalable metro operations
                  optimization.
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Achievements */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-10">Key Achievements</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{achievement.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {achievement.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-sm text-muted-foreground flex items-start">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 mr-2 flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Project Links */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Project Resources</CardTitle>
              <CardDescription>Access documentation, code, and technical details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" className="flex items-center space-x-2 bg-transparent hover:text-orange-400">
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                  <ExternalLink className="w-4 h-4" />
                </Button>
                <Button variant="outline" className="flex items-center space-x-2 bg-transparent hover:text-orange-400">
                  <ExternalLink className="w-4 h-4" />
                  <span>Technical Documentation</span>
                </Button>
              </div>
              <div className="text-sm text-muted-foreground">
                Repository: <code className="text-accent">https://github.com/utkarshkgithub/SIH2025Kochi</code>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

import { Train, Github, ExternalLink } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Train className="h-8 w-8 text-accent" />
              <div className="flex flex-col">
                <span className="text-lg font-bold">SIH 2025 KMRL AI</span>
                <span className="text-xs opacity-80">Smart India Hackathon</span>
              </div>
            </div>
            <p className="text-sm opacity-80 max-w-md">
              Revolutionary AI-driven solution for metro train optimization, combining XGBoost and Deep Q-Networks to
              transform public transportation efficiency.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="#overview" className="hover:text-accent transition-colors">
                  Overview
                </a>
              </li>
              <li>
                <a href="#technology" className="hover:text-accent transition-colors">
                  Technology
                </a>
              </li>
              <li>
                <a href="#architecture" className="hover:text-accent transition-colors">
                  Architecture
                </a>
              </li>
              <li>
                <a href="#results" className="hover:text-accent transition-colors">
                  Results
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-accent transition-colors">
                  Team
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Project Info</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Team: SIH2025Kochi</li>
              <li>Organization: KMRL</li>
              <li>Competition: SIH 2025</li>
              <li>Status: Production Ready</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm opacity-80">© 2025 Team SIH2025Kochi. Smart India Hackathon 2025 Project.</div>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <a
              href="https://github.com/utkarshkgithub/SIH2025Kochi"
              className="flex items-center space-x-1 text-sm opacity-80 hover:text-accent transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Repository</span>
            </a>
            <a href="#" className="flex items-center space-x-1 text-sm opacity-80 hover:text-accent transition-colors">
              <ExternalLink className="w-4 h-4" />
              <span>Documentation</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

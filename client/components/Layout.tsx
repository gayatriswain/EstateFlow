import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-gold rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="font-display font-bold text-xl">EstateFlow</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-foreground hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              to="/properties"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Properties
            </Link>
            <Link
              to="/about"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="hidden md:flex">
              <Phone className="w-4 h-4 mr-2" />
              (555) 123-4567
            </Button>
            <Button>Get Started</Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <Link to="/" className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-primary to-gold rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">E</span>
                </div>
                <span className="font-display font-bold text-xl">
                  EstateFlow
                </span>
              </Link>
              <p className="text-muted-foreground mb-4">
                Your trusted partner in luxury real estate. We make finding your
                dream home effortless.
              </p>
              <div className="flex space-x-4">
                <Button size="sm" variant="outline">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Us
                </Button>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Properties</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link
                    to="/properties?type=buy"
                    className="hover:text-primary transition-colors"
                  >
                    Buy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/properties?type=rent"
                    className="hover:text-primary transition-colors"
                  >
                    Rent
                  </Link>
                </li>
                <li>
                  <Link
                    to="/properties?type=luxury"
                    className="hover:text-primary transition-colors"
                  >
                    Luxury
                  </Link>
                </li>
                <li>
                  <Link
                    to="/properties?type=commercial"
                    className="hover:text-primary transition-colors"
                  >
                    Commercial
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link
                    to="/about"
                    className="hover:text-primary transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/agents"
                    className="hover:text-primary transition-colors"
                  >
                    Our Agents
                  </Link>
                </li>
                <li>
                  <Link
                    to="/testimonials"
                    className="hover:text-primary transition-colors"
                  >
                    Testimonials
                  </Link>
                </li>
                <li>
                  <Link
                    to="/careers"
                    className="hover:text-primary transition-colors"
                  >
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  (555) 123-4567
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  hello@estateflow.com
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Beverly Hills, CA
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 EstateFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

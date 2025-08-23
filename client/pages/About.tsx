import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Award, Home, Clock } from "lucide-react";

export default function About() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-6">
            About EstateFlow
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your trusted partner in luxury real estate for over 25 years
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Home className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold">10K+</div>
            <div className="text-muted-foreground text-sm">Properties Sold</div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold">25+</div>
            <div className="text-muted-foreground text-sm">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold">500+</div>
            <div className="text-muted-foreground text-sm">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Award className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold">50+</div>
            <div className="text-muted-foreground text-sm">Awards Won</div>
          </div>
        </div>

        {/* Placeholder Content */}
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-display font-semibold mb-4">
              Our Story Coming Soon
            </h2>
            <p className="text-muted-foreground mb-6">
              This section will showcase our company history, team, mission, and values. 
              Continue prompting to build out our complete company story and team profiles!
            </p>
            <Button>
              Return to Homepage
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

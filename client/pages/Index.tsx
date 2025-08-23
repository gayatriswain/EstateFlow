import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Bed, Bath, Square, Star, Phone, ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");

  const featuredProperties = [
    {
      id: 1,
      title: "Modern Luxury Villa",
      location: "Beverly Hills, CA",
      price: "$2,850,000",
      image: "/placeholder.svg",
      beds: 5,
      baths: 4,
      sqft: "4,200",
      type: "Villa",
      rating: 4.9,
      features: ["Pool", "Garden", "Garage"]
    },
    {
      id: 2,
      title: "Downtown Penthouse",
      location: "Manhattan, NY",
      price: "$5,200,000",
      image: "/placeholder.svg",
      beds: 3,
      baths: 3,
      sqft: "2,800",
      type: "Penthouse",
      rating: 4.8,
      features: ["City View", "Balcony", "Concierge"]
    },
    {
      id: 3,
      title: "Seaside Contemporary",
      location: "Malibu, CA",
      price: "$3,750,000",
      image: "/placeholder.svg",
      beds: 4,
      baths: 3,
      sqft: "3,500",
      type: "House",
      rating: 4.9,
      features: ["Ocean View", "Deck", "Beach Access"]
    }
  ];

  const stats = [
    { number: "10K+", label: "Properties Sold" },
    { number: "25+", label: "Years Experience" },
    { number: "500+", label: "Happy Clients" },
    { number: "$2B+", label: "Total Sales Volume" }
  ];

  return (
    <div>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 hero-gradient text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              Find Your Dream Home
              <span className="block text-gold">In Paradise</span>
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
              Discover luxury properties in the most exclusive locations. Your perfect home is just a search away.
            </p>

            {/* Search Bar */}
            <div className="bg-white/10 glass-effect rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70 w-5 h-5" />
                  <Input
                    type="text"
                    placeholder="Enter location, property type, or keyword..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:bg-white/30"
                  />
                </div>
                <Button className="bg-gold hover:bg-gold-600 text-black font-semibold px-8">
                  Search Properties
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-white/80">
              <span>Popular: </span>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">Villa</Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">Penthouse</Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">Luxury</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-display font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              Featured Properties
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Handpicked luxury properties that represent the finest in real estate excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <Card key={property.id} className="group hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary text-white">{property.type}</Badge>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 rounded-full p-2">
                    <Star className="w-4 h-4 text-gold fill-current" />
                    <span className="text-xs font-semibold ml-1">{property.rating}</span>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-display font-semibold text-lg mb-1">{property.title}</h3>
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="text-sm">{property.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{property.price}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Bed className="w-4 h-4 mr-1" />
                      {property.beds} beds
                    </div>
                    <div className="flex items-center">
                      <Bath className="w-4 h-4 mr-1" />
                      {property.baths} baths
                    </div>
                    <div className="flex items-center">
                      <Square className="w-4 h-4 mr-1" />
                      {property.sqft} sqft
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {property.features.map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  <Button className="w-full group" asChild>
                    <Link to={`/property/${property.id}`}>
                      View Details
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              View All Properties
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Let our expert team guide you through every step of your real estate journey
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gold hover:bg-gold-600 text-black font-semibold">
                <Phone className="w-5 h-5 mr-2" />
                Schedule Consultation
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                <Play className="w-5 h-5 mr-2" />
                Watch Virtual Tour
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  MapPin,
  Bed,
  Bath,
  Square,
  Star,
  Phone,
  ArrowRight,
  Play,
  CheckCircle,
  Users,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");

  const featuredProperties = [
    {
      id: 1,
      title: "Modern Luxury Villa",
      location: "Beverly Hills, CA",
      price: "$2,850,000",
      image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg",
      beds: 5,
      baths: 4,
      sqft: "4,200",
      type: "Villa",
      rating: 4.9,
      features: ["Pool", "Garden", "Garage"],
    },
    {
      id: 2,
      title: "Downtown Penthouse",
      location: "Manhattan, NY",
      price: "$5,200,000",
      image:
        "https://images.pexels.com/photos/8572163/pexels-photo-8572163.jpeg",
      beds: 3,
      baths: 3,
      sqft: "2,800",
      type: "Penthouse",
      rating: 4.8,
      features: ["City View", "Balcony", "Concierge"],
    },
    {
      id: 3,
      title: "Seaside Contemporary",
      location: "Malibu, CA",
      price: "$3,750,000",
      image:
        "https://images.pexels.com/photos/14384535/pexels-photo-14384535.jpeg",
      beds: 4,
      baths: 3,
      sqft: "3,500",
      type: "House",
      rating: 4.9,
      features: ["Ocean View", "Deck", "Beach Access"],
    },
  ];

  const stats = [
    { number: "10K+", label: "Properties Sold" },
    { number: "25+", label: "Years Experience" },
    { number: "500+", label: "Happy Clients" },
    { number: "$2B+", label: "Total Sales Volume" },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Michael Johnson",
      role: "Property Investor",
      image:
        "https://images.pexels.com/photos/8815915/pexels-photo-8815915.jpeg",
      content:
        "EstateFlow helped me find the perfect investment property. Their expertise and dedication made the entire process seamless. I couldn't be happier with my purchase!",
      rating: 5,
      location: "Beverly Hills, CA",
    },
    {
      id: 2,
      name: "Sarah Williams",
      role: "First-time Home Buyer",
      image:
        "https://images.pexels.com/photos/7414919/pexels-photo-7414919.jpeg",
      content:
        "As a first-time buyer, I was nervous about the process. The EstateFlow team guided me every step of the way and found me the perfect family home within my budget.",
      rating: 5,
      location: "Manhattan, NY",
    },
    {
      id: 3,
      name: "David Chen",
      role: "Luxury Home Owner",
      image:
        "https://images.pexels.com/photos/8815915/pexels-photo-8815915.jpeg",
      content:
        "The attention to detail and personalized service exceeded my expectations. They found me a stunning waterfront property that I never thought I could afford.",
      rating: 5,
      location: "Malibu, CA",
    },
  ];

  const neighborhoods = [
    {
      id: 1,
      name: "Beverly Hills",
      description:
        "Exclusive luxury living with world-class shopping and dining",
      image:
        "https://images.pexels.com/photos/5028927/pexels-photo-5028927.jpeg",
      avgPrice: "$3.2M",
      properties: "120+",
      features: ["Celebrity Homes", "Rodeo Drive", "Top Schools"],
    },
    {
      id: 2,
      name: "Manhattan Penthouses",
      description: "Sky-high luxury with breathtaking city views",
      image:
        "https://images.pexels.com/photos/8572163/pexels-photo-8572163.jpeg",
      avgPrice: "$4.8M",
      properties: "85+",
      features: ["City Views", "Concierge", "Rooftop Access"],
    },
    {
      id: 3,
      name: "Malibu Beachfront",
      description: "Oceanfront paradise with private beach access",
      image:
        "https://images.pexels.com/photos/14384535/pexels-photo-14384535.jpeg",
      avgPrice: "$5.1M",
      properties: "65+",
      features: ["Beach Access", "Ocean Views", "Privacy"],
    },
    {
      id: 4,
      name: "Monaco Marina",
      description: "European elegance with yacht club privileges",
      image:
        "https://images.pexels.com/photos/18341129/pexels-photo-18341129.jpeg",
      avgPrice: "$6.5M",
      properties: "45+",
      features: ["Marina Access", "Tax Benefits", "Luxury Amenities"],
    },
  ];

  const services = [
    {
      id: 1,
      title: "Property Search",
      description:
        "We help you find the perfect property that matches your lifestyle and investment goals.",
      icon: Search,
      features: ["Personalized search", "Market analysis", "Property tours"],
    },
    {
      id: 2,
      title: "Investment Advisory",
      description:
        "Expert guidance on real estate investments to maximize your returns.",
      icon: TrendingUp,
      features: ["ROI analysis", "Market trends", "Portfolio diversification"],
    },
    {
      id: 3,
      title: "Luxury Concierge",
      description:
        "White-glove service for high-end property transactions and lifestyle management.",
      icon: Phone,
      features: ["24/7 support", "VIP access", "Exclusive listings"],
    },
  ];

  const process = [
    {
      step: 1,
      title: "Consultation",
      description:
        "We start with understanding your needs, budget, and dream home criteria.",
    },
    {
      step: 2,
      title: "Property Search",
      description:
        "Our experts curate a selection of properties that match your requirements.",
    },
    {
      step: 3,
      title: "Tours & Analysis",
      description:
        "Private showings and detailed market analysis for your top choices.",
    },
    {
      step: 4,
      title: "Negotiation",
      description:
        "We handle all negotiations to secure the best possible deal for you.",
    },
    {
      step: 5,
      title: "Closing",
      description:
        "Seamless closing process with full legal and financial support.",
    },
  ];

  const team = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Senior Real Estate Agent",
      image:
        "https://images.pexels.com/photos/8815915/pexels-photo-8815915.jpeg",
      specialties: ["Luxury Homes", "Investment Properties"],
      experience: "12+ years",
      sales: "$500M+",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Luxury Property Specialist",
      image:
        "https://images.pexels.com/photos/8815915/pexels-photo-8815915.jpeg",
      specialties: ["Waterfront", "Commercial"],
      experience: "15+ years",
      sales: "$750M+",
    },
    {
      id: 3,
      name: "Amanda Rodriguez",
      role: "First-Time Buyer Specialist",
      image:
        "https://images.pexels.com/photos/8815915/pexels-photo-8815915.jpeg",
      specialties: ["First-Time Buyers", "Condos"],
      experience: "8+ years",
      sales: "$200M+",
    },
  ];

  const faqs = [
    {
      id: 1,
      question: "What areas do you serve?",
      answer:
        "We serve premium markets across California, New York, Florida, and select international locations including Monaco and London.",
    },
    {
      id: 2,
      question: "Do you offer virtual tours?",
      answer:
        "Yes! We provide immersive 3D virtual tours, live video walkthroughs, and drone footage for all our premium listings.",
    },
    {
      id: 3,
      question: "What is your average time to close?",
      answer:
        "Our average closing time is 30-45 days, depending on the property type and financing. We work closely with preferred lenders to expedite the process.",
    },
    {
      id: 4,
      question: "Do you assist with international buyers?",
      answer:
        "Absolutely! We have extensive experience with international transactions and can guide you through visa requirements, financing options, and legal processes.",
    },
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
              Discover luxury properties in the most exclusive locations. Your
              perfect home is just a search away.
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
              <Badge
                variant="secondary"
                className="bg-white/20 text-white border-white/30"
              >
                Villa
              </Badge>
              <Badge
                variant="secondary"
                className="bg-white/20 text-white border-white/30"
              >
                Penthouse
              </Badge>
              <Badge
                variant="secondary"
                className="bg-white/20 text-white border-white/30"
              >
                Luxury
              </Badge>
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
              Handpicked luxury properties that represent the finest in real
              estate excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <Card
                key={property.id}
                className="group hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary text-white">
                      {property.type}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 rounded-full p-2">
                    <Star className="w-4 h-4 text-gold fill-current" />
                    <span className="text-xs font-semibold ml-1">
                      {property.rating}
                    </span>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-display font-semibold text-lg mb-1">
                        {property.title}
                      </h3>
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="text-sm">{property.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        {property.price}
                      </div>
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
            <Button variant="outline" size="lg" asChild>
              <Link to="/properties">
                View All Properties
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from our satisfied clients who found their dream homes with
              EstateFlow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="relative overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-gold fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Neighborhoods */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              Featured Neighborhoods
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore exclusive communities where luxury meets lifestyle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {neighborhoods.map((neighborhood) => (
              <Card
                key={neighborhood.id}
                className="group hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={neighborhood.image}
                    alt={neighborhood.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-lg font-bold">
                      {neighborhood.avgPrice}
                    </div>
                    <div className="text-sm opacity-90">
                      {neighborhood.properties} properties
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2">
                    {neighborhood.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {neighborhood.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {neighborhood.features.map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive real estate services tailored to your unique needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => {
              const IconComponent = service.icon;
              return (
                <Card
                  key={service.id}
                  className="text-center hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-center justify-center text-sm"
                        >
                          <CheckCircle className="w-4 h-4 text-gold mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              Our Process
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              From consultation to closing, we make your real estate journey
              seamless
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {process.map((step, index) => (
                <div key={step.step} className="text-center relative">
                  <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center mx-auto mb-4 text-black font-bold text-lg">
                    {step.step}
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-white/80">{step.description}</p>
                  {index < process.length - 1 && (
                    <div className="hidden md:block absolute top-6 left-full w-full h-0.5 bg-white/20" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              Meet Our Expert Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our award-winning agents are here to guide you every step of the
              way
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <Card
                key={member.id}
                className="text-center hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-8">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full object-cover mx-auto mb-6"
                  />
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="text-primary font-medium mb-4">{member.role}</p>
                  <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                    <div>
                      <div className="font-semibold text-gold">
                        {member.experience}
                      </div>
                      <div className="text-muted-foreground">Experience</div>
                    </div>
                    <div>
                      <div className="font-semibold text-gold">
                        {member.sales}
                      </div>
                      <div className="text-muted-foreground">In Sales</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.specialties.map((specialty, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get answers to the most common questions about our real estate
              services
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="grid gap-6">
              {faqs.map((faq) => (
                <Card key={faq.id}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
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
              Let our expert team guide you through every step of your real
              estate journey
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gold hover:bg-gold-600 text-black font-semibold"
              >
                <Phone className="w-5 h-5 mr-2" />
                Schedule Consultation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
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
